import { Parent, Student } from "./person";
import { immerable } from "immer";
import type { StoredFamily } from "./stored";

export class Family {
  [immerable] = true;

  parents: Parent[] = [];
  students: Student[] = [];
  private _visitDate: string = "";

  // this is the number in the URL, e.g. /parents/4936708732223488/details
  uniqueId: string = "";

  get people() {
    return [...this.students, ...this.parents];
  }

  get displayName() {
    return this.students.map((student) => {
      const gradePrefix = student.grade.length > 0 ? `${student.grade}-` : "";
      return `${gradePrefix}${student.displayName}`;
    }).join(" / ");
  }

  get visitDate(): Date {
    return new Date(this._visitDate);
  }

  set visitDate(visitDate: Date) {
    this._visitDate = visitDate.toJSON();
  }

  withUniqueId(uniqueId: string): Family {
    this.uniqueId = uniqueId;
    return this;
  }

  withVisitDate(visitDate: Date): Family {
    this.visitDate = visitDate;
    return this;
  }

  studentsInSameSchool(student: Student): Student[] {
    return this.students.filter(s => s.targetSchool === student.targetSchool);
  }

  toStored(): StoredFamily {
    return {
      uniqueId: this.uniqueId,
      _visitDate: this._visitDate,
      parents: this.parents.map(p => p.toStored()),
      students: this.students.map(s => s.toStored()),
    };
  }

  static fromStored(stored: StoredFamily): Family {
    const family = new Family();
    family.uniqueId = stored.uniqueId;
    family.parents = stored.parents.map(p => Parent.fromStored(p));
    family.students = stored.students.map(s => Student.fromStored(s));
    family.visitDate = new Date(stored._visitDate);
    return family;
  }
}
