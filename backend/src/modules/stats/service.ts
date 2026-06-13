import { prisma } from "../../db";
import { ExamStatus, ExamResult } from "../../generated/prisma";

export class StatsService {
  async getDailyStats(date: string) {
    if (!date) {
      return { passed: 0, failed: 0, pending: 0, date };
    }

    const startOfDay = new Date(`${date}T00:00:00.000Z`);
    const endOfDay = new Date(`${date}T23:59:59.999Z`);

    const dateFilter = {
      gte: startOfDay,
      lte: endOfDay,
    };

    const [total, passed, failed] = await Promise.all([
      // Total count
      prisma.applicant.count({
        where: {
          updatedAt: dateFilter,
        },
      }),
      // Passed count
      prisma.applicant.count({
        where: {
          updatedAt: dateFilter,
          physicalTest: { result: ExamResult.PASS },
          theoryTest: { result: ExamResult.PASS },
          practicalTest: { result: ExamResult.PASS },
        },
      }),
      // Failed count
      prisma.applicant.count({
        where: {
          updatedAt: dateFilter,
          OR: [
            { physicalTest: { result: ExamResult.FAIL } },
            { theoryTest: { result: ExamResult.FAIL } },
            { practicalTest: { result: ExamResult.FAIL } },
          ],
        },
      }),
    ]);

    const pending = total - passed - failed;

    return { passed, failed, pending, date };
  }
}
