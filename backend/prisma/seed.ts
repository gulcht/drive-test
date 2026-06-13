import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, ExamStatus, ExamResult } from "../src/generated/prisma";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to seed the database.");
}

const pool = new Pool({ connectionString: databaseUrl });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const SEED_DATA = [
  { firstName: "สมชาย", lastName: "ใจดี", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 45, roadLines: 42, givingWay: 48 }, practicalTest: "pass", updatedAt: "2024-06-10T08:30:00.000Z" },
  { firstName: "สมหญิง", lastName: "รักเรียน", physicalTest: { colorBlindness: true, longSightedness: false, astigmatism: true, response: true }, theoryTest: { trafficSigns: 30, roadLines: 35, givingWay: 25 }, practicalTest: "fail", updatedAt: "2024-06-10T09:15:00.000Z" },
  { firstName: "กมล", lastName: "ขยัน", physicalTest: null, theoryTest: null, practicalTest: null, updatedAt: "2024-06-10T10:00:00.000Z" },
  { firstName: "วิชัย", lastName: "มานะ", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 50, roadLines: 50, givingWay: 50 }, practicalTest: "pass", updatedAt: "2024-06-09T08:00:00.000Z" },
  { firstName: "อรทัย", lastName: "ใจบุญ", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 40, roadLines: 40, givingWay: 41 }, practicalTest: "pass", updatedAt: "2024-06-09T11:20:00.000Z" },
  { firstName: "นิพล", lastName: "ดีเด่น", physicalTest: { colorBlindness: false, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 38, roadLines: 42, givingWay: 45 }, practicalTest: "fail", updatedAt: "2024-06-09T14:45:00.000Z" },
  { firstName: "ปรีชา", lastName: "ช่างคิด", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 48, roadLines: 47, givingWay: 46 }, practicalTest: "pass", updatedAt: "2024-06-10T11:00:00.000Z" },
  { firstName: "สุรี", lastName: "พรสวรรค์", physicalTest: { colorBlindness: true, longSightedness: false, astigmatism: false, response: true }, theoryTest: { trafficSigns: 25, roadLines: 30, givingWay: 28 }, practicalTest: "fail", updatedAt: "2024-06-10T12:30:00.000Z" },
  { firstName: "มานะ", lastName: "อดทน", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 42, roadLines: 44, givingWay: 43 }, practicalTest: "pass", updatedAt: "2024-06-10T13:45:00.000Z" },
  { firstName: "วารี", lastName: "สะอาด", physicalTest: null, theoryTest: null, practicalTest: null, updatedAt: "2024-06-10T14:00:00.000Z" },
  { firstName: "ชัยยุทธ", lastName: "เก่งกาจ", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 47, roadLines: 48, givingWay: 49 }, practicalTest: "pass", updatedAt: "2024-06-10T15:15:00.000Z" },
  { firstName: "สุดา", lastName: "น่ารัก", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 45, roadLines: 45, givingWay: 45 }, practicalTest: "pass", updatedAt: "2024-06-10T16:20:00.000Z" },
  { firstName: "นที", lastName: "ไหลเย็น", physicalTest: { colorBlindness: false, longSightedness: false, astigmatism: true, response: true }, theoryTest: { trafficSigns: 35, roadLines: 32, givingWay: 30 }, practicalTest: "fail", updatedAt: "2024-06-10T17:00:00.000Z" },
  { firstName: "รุ่งนภา", lastName: "ฟ้าใส", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 41, roadLines: 41, givingWay: 41 }, practicalTest: "pass", updatedAt: "2024-06-10T17:45:00.000Z" },
  { firstName: "สมพงษ์", lastName: "จริงใจ", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 49, roadLines: 49, givingWay: 49 }, practicalTest: "pass", updatedAt: "2024-06-10T18:00:00.000Z" },
  { firstName: "จินตนา", lastName: "ความหวัง", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 10, roadLines: 10, givingWay: 10 }, practicalTest: "fail", updatedAt: "2024-06-10T18:30:00.000Z" },
  { firstName: "อานนท์", lastName: "สดใส", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 44, roadLines: 44, givingWay: 44 }, practicalTest: "pass", updatedAt: "2024-06-10T19:15:00.000Z" },
  { firstName: "พัชรี", lastName: "มีศิลป์", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 46, roadLines: 46, givingWay: 46 }, practicalTest: "pass", updatedAt: "2024-06-10T20:00:00.000Z" },
  { firstName: "ทวี", lastName: "โชคดี", physicalTest: null, theoryTest: null, practicalTest: null, updatedAt: "2024-06-10T20:45:00.000Z" },
  { firstName: "รัตนา", lastName: "มณี", physicalTest: { colorBlindness: true, longSightedness: true, astigmatism: true, response: true }, theoryTest: { trafficSigns: 48, roadLines: 48, givingWay: 48 }, practicalTest: "pass", updatedAt: "2024-06-10T21:30:00.000Z" },
];

function calculatePhysicalResult(test: any): ExamResult {
  const values = [test.colorBlindness, test.longSightedness, test.astigmatism, test.response];
  const passedCount = values.filter(Boolean).length;
  return passedCount >= 3 ? ExamResult.PASS : ExamResult.FAIL;
}

function calculateTheoryResult(test: any): ExamResult {
  const totalScore = test.trafficSigns + test.roadLines + test.givingWay;
  return totalScore >= 120 ? ExamResult.PASS : ExamResult.FAIL;
}

async function main() {
  // Clear existing records
  await prisma.applicant.deleteMany({});

  for (const item of SEED_DATA) {
    const date = new Date(item.updatedAt);

    const physicalData = item.physicalTest
      ? {
          status: ExamStatus.DONE,
          result: calculatePhysicalResult(item.physicalTest),
          colorBlindness: item.physicalTest.colorBlindness,
          longSightedness: item.physicalTest.longSightedness,
          astigmatism: item.physicalTest.astigmatism,
          response: item.physicalTest.response,
        }
      : {
          status: ExamStatus.NOT_STARTED,
          result: null,
          colorBlindness: false,
          longSightedness: false,
          astigmatism: false,
          response: false,
        };

    const theoryData = item.theoryTest
      ? {
          status: ExamStatus.DONE,
          result: calculateTheoryResult(item.theoryTest),
          trafficSigns: item.theoryTest.trafficSigns,
          roadLines: item.theoryTest.roadLines,
          givingWay: item.theoryTest.givingWay,
        }
      : {
          status: ExamStatus.NOT_STARTED,
          result: null,
          trafficSigns: 0,
          roadLines: 0,
          givingWay: 0,
        };

    const practicalData = item.practicalTest
      ? {
          status: ExamStatus.DONE,
          result: item.practicalTest === "pass" ? ExamResult.PASS : ExamResult.FAIL,
        }
      : {
          status: ExamStatus.NOT_STARTED,
          result: null,
        };

    await prisma.applicant.create({
      data: {
        firstName: item.firstName,
        lastName: item.lastName,
        createdAt: date,
        updatedAt: date,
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
    });
  }

  console.log("Database seeded successfully with 20 records!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
