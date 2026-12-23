import { Gender } from "./gender";
import { LanguageCategory } from "./language_category";
import { StatusInCanada } from "./status_in_canada";
import type { SecondaryMathAssessmentGrading } from "./secondary_math_assessment";

/**
 * The plain, stored shape of a {@link SecondaryMathAssessment}.
 */
export type StoredSecondaryMathAssessment = {
  diagnosticTasks: string[];
  courseCode: string;
  gradingTable: SecondaryMathAssessmentGrading;
  passed: boolean;
};

/** The fields shared by every person, in the plain shape used for storage. */
export type StoredPerson = {
  firstName: string;
  middleName: string;
  lastName: string;
  phone: string;
  address: string;
  // Address edits are synced across all family members unless this is set to true.
  isAddressUnique: boolean;
  completedSteps: string[];
};

export type StoredParent = StoredPerson & {
  email: string;
  parentNotes: string;
};

export type StoredStudent = StoredPerson & {
  dateOfBirth: string;
  countryOfBirth: string;
  studentNotes: string;

  // Fields below are captured from Aspen Demographics.
  legalFirstName: string;
  legalMiddleName: string;
  legalLastName: string;
  gender: Gender;
  localId: string;
  originalOid: string;
  // Grade on the page. The actual `grade` is incremented if the student is pre-registered to next year.
  demographicsGrade: string;
  homeLanguage: string;
  currentSchool: string;
  transferSchool: string;
  nextYearSchool: string;

  // Fields below are captured from Aspen Citizenship.
  statusInCanada: StatusInCanada;
  countryOfLastResidence: string;
  dateOfEntryToCanada: string;

  // Fields below are captured from Aspen FRC Tracker.
  secondaryCourseRecommendations: string;
  languageCategory: LanguageCategory;
  listeningStep: string;
  speakingStep: string;
  readingStep: string;
  writingStep: string;
  overallStep: string;
  educationComments: string;
  secondaryMathAssessment: StoredSecondaryMathAssessment | null;
};

/** The plain, stored shape of a {@link Family}. */
export type StoredFamily = {
  uniqueId: string;
  _visitDate: string;
  parents: StoredParent[];
  students: StoredStudent[];
};