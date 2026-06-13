export type PhysicalTest = {
  colorBlindness: boolean;
  longSightedness: boolean;
  astigmatism: boolean;
  response: boolean;
  status?: "NOT_STARTED" | "DONE";
};

export type TheoryTest = {
  trafficSigns: number;
  roadLines: number;
  givingWay: number;
  status?: "NOT_STARTED" | "DONE";
};

export type PracticalTest = "pass" | "fail" | null;

export type Applicant = {
  id: string;
  firstName: string;
  lastName: string;
  physicalTest: PhysicalTest;
  theoryTest: TheoryTest;
  practicalTest: PracticalTest;
  updatedAt: string;
};
