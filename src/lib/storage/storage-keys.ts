
export const STORAGE_KEYS = {
    SESSION: "cat_demo_session",
    USERS: "cat_users",
    STUDENTS: "cat_students",
    STAFF: "cat_staff",
    COURSES: "cat_courses",
    DEPARTMENTS: "cat_departments",
    APPLICATIONS: "cat_applications",
    ATTENDANCE: "cat_attendance",
    ASSIGNMENTS: "cat_assignments",
    TIMETABLE: "cat_timetable",
    FEES: "cat_fees",
    PAYMENTS: "cat_payments",
    ANNOUNCEMENTS: "cat_announcements",
    THEME: "cat-college-theme",
    INITIALIZED: "cat_demo_initialized",
} as const;

export type StorageKey =
    (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
