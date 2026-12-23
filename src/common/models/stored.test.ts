import { Parent, Student } from "./person";
import { Family } from "./family";
import { SecondaryMathAssessment } from "./secondary_math_assessment";
import { Gender } from "./gender";
import { LanguageCategory } from "./language_category";
import { StatusInCanada } from "./status_in_canada";

// The stored shape and the model class are two lists that must stay in sync.
// These tests fail if a field is added to one and forgotten in the other.

describe("stored shape matches the model's fields", () => {
  test("Parent", () => {
    expect(Object.keys(new Parent().toStored()).sort()).toEqual(Object.keys(new Parent()).sort());
  });

  test("Student", () => {
    expect(Object.keys(new Student().toStored()).sort()).toEqual(Object.keys(new Student()).sort());
  });

  test("Family", () => {
    expect(Object.keys(new Family().toStored()).sort()).toEqual(Object.keys(new Family()).sort());
  });

  test("SecondaryMathAssessment", () => {
    const assessment = new SecondaryMathAssessment("MTH1W");
    expect(Object.keys(assessment.toStored()).sort()).toEqual(Object.keys(assessment).sort());
  });
});

describe("toStored() -> fromStored() preserves every field", () => {
  test("Parent", () => {
    const parent = new Parent();
    parent.firstName = "sentinel-firstName";
    parent.middleName = "sentinel-middleName";
    parent.lastName = "sentinel-lastName";
    parent.phone = "sentinel-phone";
    parent.address = "sentinel-address";
    parent.isAddressUnique = true;
    parent.completedSteps = ["sentinel-step-1", "sentinel-step-2"];
    parent.email = "sentinel-email";
    parent.parentNotes = "sentinel-parentNotes";

    const restored = Parent.fromStored(parent.toStored());
    expect(restored).toEqual(parent);
  });

  test("Student", () => {
    const student = new Student();
    student.firstName = "sentinel-firstName";
    student.middleName = "sentinel-middleName";
    student.lastName = "sentinel-lastName";
    student.phone = "sentinel-phone";
    student.address = "sentinel-address";
    student.isAddressUnique = true;
    student.completedSteps = ["sentinel-step-1"];
    student.dateOfBirth = "sentinel-dateOfBirth";
    student.countryOfBirth = "sentinel-countryOfBirth";
    student.studentNotes = "sentinel-studentNotes";
    student.legalFirstName = "sentinel-legalFirstName";
    student.legalMiddleName = "sentinel-legalMiddleName";
    student.legalLastName = "sentinel-legalLastName";
    student.gender = Gender.PreferToSpecify;
    student.localId = "sentinel-localId";
    student.originalOid = "sentinel-originalOid";
    student.demographicsGrade = "sentinel-demographicsGrade";
    student.homeLanguage = "sentinel-homeLanguage";
    student.currentSchool = "sentinel-currentSchool";
    student.transferSchool = "sentinel-transferSchool";
    student.nextYearSchool = "sentinel-nextYearSchool";
    student.statusInCanada = StatusInCanada.Other;
    student.countryOfLastResidence = "sentinel-countryOfLastResidence";
    student.dateOfEntryToCanada = "sentinel-dateOfEntryToCanada";
    student.secondaryCourseRecommendations = "sentinel-secondaryCourseRecommendations";
    student.languageCategory = LanguageCategory.ESL;
    student.listeningStep = "sentinel-listeningStep";
    student.speakingStep = "sentinel-speakingStep";
    student.readingStep = "sentinel-readingStep";
    student.writingStep = "sentinel-writingStep";
    student.overallStep = "sentinel-overallStep";
    student.educationComments = "sentinel-educationComments";
    student.secondaryMathAssessment = new SecondaryMathAssessment("MTH1W");

    const restored = Student.fromStored(student.toStored());
    expect(restored).toEqual(student);
  });

  test("Family", () => {
    const family = new Family();
    family.uniqueId = "sentinel-uniqueId";
    family.parents = [new Parent()];
    family.students = [new Student()];
    family.visitDate = new Date("2026-12-23T00:00:00.000Z");

    const restored = Family.fromStored(family.toStored());
    expect(restored).toEqual(family);
  });

  test("SecondaryMathAssessment", () => {
    const assessment = new SecondaryMathAssessment("MTH1W");
    assessment.diagnosticTasks = ["sentinel-task-1"];
    assessment.gradingTable = { P: ["sentinel-P"], S: ["sentinel-S"], L: ["sentinel-L"] };
    assessment.passed = false;

    const restored = SecondaryMathAssessment.fromStored(assessment.toStored());
    expect(restored).toEqual(assessment);
  });
});