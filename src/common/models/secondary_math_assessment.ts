import { SecondaryMathExams } from "./secondary_math_exams";
import { immerable } from "immer";
import type { StoredSecondaryMathAssessment } from "./stored";

export const SecondaryMathAssessmentGrade = ["P", "S", "L"] as const;
export type SecondaryMathAssessmentGrade = typeof SecondaryMathAssessmentGrade[number];

export type SecondaryMathAssessmentGrading = Record<SecondaryMathAssessmentGrade, string[]>;

export const SecondaryMathExamLevel = [9, 10, 11, 12] as const;
export type SecondaryMathExamLevel = typeof SecondaryMathExamLevel[number];

export class SecondaryMathAssessment {
  [immerable] = true;

  diagnosticTasks: string[];
  courseCode: string;
  gradingTable: SecondaryMathAssessmentGrading;
  passed: boolean;

  constructor(courseCode: string) {
    this.diagnosticTasks = [];
    this.courseCode = courseCode;
    this.gradingTable = { "P": [], "S": [], "L": [] };
    this.passed = true;
  }

  get gradeLevelOfExam() {
    return SecondaryMathExams[this.courseCode].gradeLevel as SecondaryMathExamLevel;
  }

  get examAudience() {
    return SecondaryMathExams[this.courseCode].audience[0];
  }

  toStored(): StoredSecondaryMathAssessment {
    return {
      diagnosticTasks: this.diagnosticTasks,
      courseCode: this.courseCode,
      gradingTable: this.gradingTable,
      passed: this.passed,
    };
  }

  static fromStored(stored: StoredSecondaryMathAssessment): SecondaryMathAssessment {
    const assessment = new SecondaryMathAssessment(stored.courseCode);
    assessment.diagnosticTasks = stored.diagnosticTasks;
    assessment.gradingTable = stored.gradingTable;
    assessment.passed = stored.passed;
    return assessment;
  }
}
