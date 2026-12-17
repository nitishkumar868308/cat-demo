
import type { DemoUser } from "@/types/auth";

export const seedUsers: DemoUser[] = [
    {
        id: "user-admin",
        name: "CAT Administrator",
        email: "admin@cat.demo",
        password: "CatDemo@2026",
        role: "admin",
        isActive: true,
    },

    // Staff — Academic Administrator
    {
        id: "user-staff-001",
        name: "James Mwangi",
        email: "james.staff@cat.demo",
        password: "CatDemo@2026",
        role: "staff",
        isActive: true,
        linkedRecordId: "staff-001",
    },

    // Staff — ICT Lecturer
    {
        id: "user-staff-002",
        name: "Peter Omondi",
        email: "peter.staff@cat.demo",
        password: "CatDemo@2026",
        role: "staff",
        isActive: true,
        linkedRecordId: "staff-002",
    },

    // Staff — Accounting Lecturer
    {
        id: "user-staff-003",
        name: "Mary Njeri",
        email: "mary.staff@cat.demo",
        password: "CatDemo@2026",
        role: "staff",
        isActive: true,
        linkedRecordId: "staff-003",
    },

    // Staff — Finance Officer
    {
        id: "user-staff-004",
        name: "Susan Atieno",
        email: "susan.staff@cat.demo",
        password: "CatDemo@2026",
        role: "staff",
        isActive: true,
        linkedRecordId: "staff-004",
    },

    // Students
    {
        id: "user-student-001",
        name: "Brian Otieno",
        email: "brian.student@cat.demo",
        password: "CatDemo@2026",
        role: "student",
        isActive: true,
        linkedRecordId: "student-001",
    },
    {
        id: "user-student-002",
        name: "Grace Wanjiku",
        email: "grace.student@cat.demo",
        password: "CatDemo@2026",
        role: "student",
        isActive: true,
        linkedRecordId: "student-002",
    },
];
