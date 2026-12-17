
export type StudentStatus =
    | "active"
    | "inactive"
    | "graduated"
    | "suspended";

export interface Student {
    id: string;
    admissionNumber: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    gender: "male" | "female" | "other";
    dateOfBirth: string;
    courseId: string;
    departmentId: string;
    intake: string;
    admissionDate: string;
    studyMode: "full-time" | "part-time" | "online";
    status: StudentStatus;
    yearOfStudy: number;
    profileImage?: string;
    county: string;
    emergencyContact: string;
}
