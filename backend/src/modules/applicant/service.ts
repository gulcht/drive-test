import { prisma } from "../../db";
import { CreateApplicantInput, UpdateApplicantInput, GetApplicantsQueryInput } from "./model";
import { ExamStatus, ExamResult } from "../../generated/prisma";

export class ApplicantService {
  private static calculatePhysicalResult(test: {
    colorBlindness: boolean;
    longSightedness: boolean;
    astigmatism: boolean;
    response: boolean;
  }): ExamResult {
    const values = [test.colorBlindness, test.longSightedness, test.astigmatism, test.response];
    const passedCount = values.filter(Boolean).length;
    return passedCount >= 3 ? ExamResult.PASS : ExamResult.FAIL;
  }

  private static calculateTheoryResult(test: {
    trafficSigns: number;
    roadLines: number;
    givingWay: number;
  }): ExamResult {
    const totalScore = test.trafficSigns + test.roadLines + test.givingWay;
    return totalScore >= 120 ? ExamResult.PASS : ExamResult.FAIL;
  }

  private static mapApplicant(dbApplicant: any) {
    return {
      id: dbApplicant.id,
      firstName: dbApplicant.firstName,
      lastName: dbApplicant.lastName,
      physicalTest: {
        colorBlindness: dbApplicant.physicalTest?.colorBlindness ?? false,
        longSightedness: dbApplicant.physicalTest?.longSightedness ?? false,
        astigmatism: dbApplicant.physicalTest?.astigmatism ?? false,
        response: dbApplicant.physicalTest?.response ?? false,
        status: dbApplicant.physicalTest?.status ?? ExamStatus.NOT_STARTED,
      },
      theoryTest: {
        trafficSigns: dbApplicant.theoryTest?.trafficSigns ?? 0,
        roadLines: dbApplicant.theoryTest?.roadLines ?? 0,
        givingWay: dbApplicant.theoryTest?.givingWay ?? 0,
        status: dbApplicant.theoryTest?.status ?? ExamStatus.NOT_STARTED,
      },
      practicalTest: dbApplicant.practicalTest?.result === ExamResult.PASS
        ? ("pass" as const)
        : dbApplicant.practicalTest?.result === ExamResult.FAIL
        ? ("fail" as const)
        : null,
      updatedAt: dbApplicant.updatedAt.toISOString(),
    };
  }

  async getApplicants(query: GetApplicantsQueryInput) {
    const { page = 1, limit = 10, search = "", date = "", status = "all" } = query;

    const skip = (page - 1) * limit;
    const take = limit;

    const where: any = {};

    // 1. Search filter (firstName or lastName)
    if (search.trim()) {
      where.OR = [
        { firstName: { contains: search, mode: "insensitive" } },
        { lastName: { contains: search, mode: "insensitive" } },
      ];
    }

    // 2. Date filter (YYYY-MM-DD)
    if (date.trim()) {
      const startOfDay = new Date(`${date}T00:00:00.000Z`);
      const endOfDay = new Date(`${date}T23:59:59.999Z`);
      where.updatedAt = {
        gte: startOfDay,
        lte: endOfDay,
      };
    }

    // 3. Status filter (ผ่านการทดสอบ / ไม่ผ่านการทดสอบ / รอพิจารณา)
    if (status !== "all") {
      if (status === "ผ่านการทดสอบ") {
        where.physicalTest = { result: ExamResult.PASS };
        where.theoryTest = { result: ExamResult.PASS };
        where.practicalTest = { result: ExamResult.PASS };
      } else if (status === "ไม่ผ่านการทดสอบ") {
        where.OR = [
          { physicalTest: { result: ExamResult.FAIL } },
          { theoryTest: { result: ExamResult.FAIL } },
          { practicalTest: { result: ExamResult.FAIL } },
        ];
      } else if (status === "รอพิจารณา") {
        where.AND = [
          { physicalTest: { OR: [{ status: ExamStatus.NOT_STARTED }, { result: ExamResult.PASS }] } },
          { theoryTest: { OR: [{ status: ExamStatus.NOT_STARTED }, { result: ExamResult.PASS }] } },
          { practicalTest: { OR: [{ status: ExamStatus.NOT_STARTED }, { result: ExamResult.PASS }] } },
          {
            OR: [
              { physicalTest: { status: ExamStatus.NOT_STARTED } },
              { theoryTest: { status: ExamStatus.NOT_STARTED } },
              { practicalTest: { status: ExamStatus.NOT_STARTED } },
            ],
          },
        ];
      }
    }

    const [total, applicants] = await Promise.all([
      prisma.applicant.count({ where }),
      prisma.applicant.findMany({
        where,
        include: {
          physicalTest: true,
          theoryTest: true,
          practicalTest: true,
        },
        orderBy: {
          updatedAt: "desc",
        },
        skip,
        take,
      }),
    ]);

    return {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: applicants.map(ApplicantService.mapApplicant),
    };
  }

  async getApplicantById(id: string) {
    const applicant = await prisma.applicant.findUnique({
      where: { id },
      include: {
        physicalTest: true,
        theoryTest: true,
        practicalTest: true,
      },
    });

    if (!applicant) return null;
    return ApplicantService.mapApplicant(applicant);
  }

  async createApplicant(body: CreateApplicantInput) {
    const { firstName, lastName, physicalTest, theoryTest, practicalTest } = body;

    const physicalData = physicalTest
      ? {
          status: ExamStatus.DONE,
          result: ApplicantService.calculatePhysicalResult(physicalTest),
          colorBlindness: physicalTest.colorBlindness,
          longSightedness: physicalTest.longSightedness,
          astigmatism: physicalTest.astigmatism,
          response: physicalTest.response,
        }
      : {
          status: ExamStatus.NOT_STARTED,
          result: null,
          colorBlindness: false,
          longSightedness: false,
          astigmatism: false,
          response: false,
        };

    const theoryData = theoryTest
      ? {
          status: ExamStatus.DONE,
          result: ApplicantService.calculateTheoryResult(theoryTest),
          trafficSigns: theoryTest.trafficSigns,
          roadLines: theoryTest.roadLines,
          givingWay: theoryTest.givingWay,
        }
      : {
          status: ExamStatus.NOT_STARTED,
          result: null,
          trafficSigns: 0,
          roadLines: 0,
          givingWay: 0,
        };

    const practicalData = practicalTest
      ? {
          status: ExamStatus.DONE,
          result: practicalTest === "pass" ? ExamResult.PASS : ExamResult.FAIL,
        }
      : {
          status: ExamStatus.NOT_STARTED,
          result: null,
        };

    const applicant = await prisma.applicant.create({
      data: {
        firstName,
        lastName,
        physicalTest: {
          create: physicalData,
        },
        theoryTest: {
          create: theoryData,
        },
        practicalTest: {
          create: practicalData,
        },
      },
      include: {
        physicalTest: true,
        theoryTest: true,
        practicalTest: true,
      },
    });

    return ApplicantService.mapApplicant(applicant);
  }

  async updateApplicant(id: string, body: UpdateApplicantInput) {
    const { firstName, lastName, physicalTest, theoryTest, practicalTest } = body;

    // Build update data
    const updateData: any = {};
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;

    if (physicalTest !== undefined) {
      updateData.physicalTest = {
        upsert: {
          create: physicalTest
            ? {
                status: ExamStatus.DONE,
                result: ApplicantService.calculatePhysicalResult(physicalTest),
                colorBlindness: physicalTest.colorBlindness,
                longSightedness: physicalTest.longSightedness,
                astigmatism: physicalTest.astigmatism,
                response: physicalTest.response,
              }
            : {
                status: ExamStatus.NOT_STARTED,
                result: null,
                colorBlindness: false,
                longSightedness: false,
                astigmatism: false,
                response: false,
              },
          update: physicalTest
            ? {
                status: ExamStatus.DONE,
                result: ApplicantService.calculatePhysicalResult(physicalTest),
                colorBlindness: physicalTest.colorBlindness,
                longSightedness: physicalTest.longSightedness,
                astigmatism: physicalTest.astigmatism,
                response: physicalTest.response,
              }
            : {
                status: ExamStatus.NOT_STARTED,
                result: null,
                colorBlindness: false,
                longSightedness: false,
                astigmatism: false,
                response: false,
              },
        },
      };
    }

    if (theoryTest !== undefined) {
      updateData.theoryTest = {
        upsert: {
          create: theoryTest
            ? {
                status: ExamStatus.DONE,
                result: ApplicantService.calculateTheoryResult(theoryTest),
                trafficSigns: theoryTest.trafficSigns,
                roadLines: theoryTest.roadLines,
                givingWay: theoryTest.givingWay,
              }
            : {
                status: ExamStatus.NOT_STARTED,
                result: null,
                trafficSigns: 0,
                roadLines: 0,
                givingWay: 0,
              },
          update: theoryTest
            ? {
                status: ExamStatus.DONE,
                result: ApplicantService.calculateTheoryResult(theoryTest),
                trafficSigns: theoryTest.trafficSigns,
                roadLines: theoryTest.roadLines,
                givingWay: theoryTest.givingWay,
              }
            : {
                status: ExamStatus.NOT_STARTED,
                result: null,
                trafficSigns: 0,
                roadLines: 0,
                givingWay: 0,
              },
        },
      };
    }

    if (practicalTest !== undefined) {
      updateData.practicalTest = {
        upsert: {
          create: practicalTest
            ? {
                status: ExamStatus.DONE,
                result: practicalTest === "pass" ? ExamResult.PASS : ExamResult.FAIL,
              }
            : {
                status: ExamStatus.NOT_STARTED,
                result: null,
              },
          update: practicalTest
            ? {
                status: ExamStatus.DONE,
                result: practicalTest === "pass" ? ExamResult.PASS : ExamResult.FAIL,
              }
            : {
                status: ExamStatus.NOT_STARTED,
                result: null,
              },
        },
      };
    }

    // Prisma updates trigger the @updatedAt automatically
    const applicant = await prisma.applicant.update({
      where: { id },
      data: updateData,
      include: {
        physicalTest: true,
        theoryTest: true,
        practicalTest: true,
      },
    });

    return ApplicantService.mapApplicant(applicant);
  }

  async deleteApplicant(id: string) {
    // Rely on cascade delete configured in prisma schema
    await prisma.applicant.delete({
      where: { id },
    });
    return true;
  }
}
