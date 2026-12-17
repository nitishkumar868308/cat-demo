
import type { Department } from "@/types/department";

export const seedDepartments: Department[] = [
    {
        id: "dept-business",
        code: "BUS",
        name: "Business Studies",
        description: "Business, management and professional studies.",
        headOfDepartment: "EMP-001",
        status: "active",
    },
    {
        id: "dept-ict",
        code: "ICT",
        name: "Information Technology",
        description: "Computing, information technology and digital skills.",
        headOfDepartment: "EMP-002",
        status: "active",
    },
    {
        id: "dept-accounting",
        code: "ACC",
        name: "Accounting and Finance",
        description: "Accounting, finance and business administration.",
        headOfDepartment: "EMP-003",
        status: "active",
    },
    {
        id: "dept-professional",
        code: "PRO",
        name: "Professional Programmes",
        description: "Professional certification and career development.",
        headOfDepartment: "EMP-004",
        status: "active",
    },
];
