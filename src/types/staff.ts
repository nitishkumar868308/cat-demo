
export type StaffRole =
    | "lecturer"
    | "administrator"
    | "accountant"
    | "librarian"
    | "support";

export interface StaffMember {
    id: string;
    employeeNumber: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: StaffRole;
    departmentId: string;
    designation: string;
    employmentType: "full-time" | "part-time" | "contract";
    joiningDate: string;
    status: "active" | "inactive" | "on-leave";
    profileImage?: string;
}
