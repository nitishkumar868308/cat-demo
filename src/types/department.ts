
export interface Department {
    id: string;
    code: string;
    name: string;
    description: string;
    headOfDepartment: string;
    status: "active" | "inactive";
}
