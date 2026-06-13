import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Applicant } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculatePhysicalStatus(applicant: Applicant) {
  const { physicalTest } = applicant;
  if (physicalTest.status === "NOT_STARTED") return "pending";

  if (physicalTest.status === "DONE") {
    const passedCount = [
      physicalTest.colorBlindness,
      physicalTest.longSightedness,
      physicalTest.astigmatism,
      physicalTest.response
    ].filter(Boolean).length;
    return passedCount >= 3 ? "pass" : "fail";
  }

  const { status, ...rest } = physicalTest;
  const values = Object.values(rest);
  const attempted = values.some(v => v === true);
  if (!attempted) return "pending";

  const passedCount = values.filter(Boolean).length;
  return passedCount >= 3 ? "pass" : "fail";
}

export function calculateTheoryStatus(applicant: Applicant) {
  const { theoryTest } = applicant;
  if (theoryTest.status === "NOT_STARTED") return "pending";

  if (theoryTest.status === "DONE") {
    const totalScore = theoryTest.trafficSigns + theoryTest.roadLines + theoryTest.givingWay;
    const maxScore = 150;
    return (totalScore / maxScore) >= 0.8 ? "pass" : "fail";
  }

  const { status, ...rest } = theoryTest;
  const values = Object.values(rest);
  const attempted = values.some(v => v > 0);
  if (!attempted) return "pending";

  const totalScore = theoryTest.trafficSigns + theoryTest.roadLines + theoryTest.givingWay;
  const maxScore = 150;
  return (totalScore / maxScore) >= 0.8 ? "pass" : "fail";
}

export function getFinalStatus(applicant: Applicant) {
  const physical = calculatePhysicalStatus(applicant);
  const theory = calculateTheoryStatus(applicant);

  let practical: "pass" | "fail" | "pending" = "pending";
  if (applicant.practicalTest === "pass") practical = "pass";
  else if (applicant.practicalTest === "fail") practical = "fail";

  const results = [physical, theory, practical];

  if (results.every(r => r === "pass")) return "ผ่านการทดสอบ";
  if (results.some(r => r === "fail")) return "ไม่ผ่านการทดสอบ";
  return "รอพิจารณา";
}
