import { STORAGE_KEYS } from "@/lib/storage/storage-keys";
import { getStorageItem, setStorageItem } from "@/lib/storage/local-storage";

import { seedUsers } from "./users";
import { seedStudents } from "./students";
import { seedStaff } from "./staff";
import { seedCourses } from "./courses";
import { seedDepartments } from "./departments";
import { getAllStudentPortalSeeds } from "./student-portal";

const studentStorageKey = (studentId: string, suffix: string) =>
    `cat_student_${studentId}_${suffix}`;

export function initializeDemoData(): boolean {
    if (typeof window === "undefined") return false;

    const initialized = getStorageItem<boolean>(
        STORAGE_KEYS.INITIALIZED,
        false,
    );

    const studentSeeds = getAllStudentPortalSeeds(seedStudents);

    // Existing users: only add missing demo data.
    // Existing saved data is never overwritten.
    if (initialized) {
        const migrationResults = studentSeeds.flatMap((student) => [
            ensureStudentData(student.studentId, "assignments", student.assignments),
            ensureStudentData(student.studentId, "attendance", student.attendance),
            ensureStudentData(student.studentId, "timetable", student.timetable),
            ensureStudentData(student.studentId, "fees", student.fees),
            ensureStudentData(student.studentId, "announcements", student.announcements),
            ensureStudentData(student.studentId, "resources", student.resources),
        ]);

        return migrationResults.every(Boolean);
    }

    const allAssignments = studentSeeds.flatMap((item) => item.assignments);
    const allAttendance = studentSeeds.flatMap((item) => item.attendance);
    const allTimetable = studentSeeds.flatMap((item) => item.timetable);
    const allFees = studentSeeds.flatMap((item) => item.fees);
    const allAnnouncements = studentSeeds[0]?.announcements ?? [];

    const globalResults = [
        setStorageItem(STORAGE_KEYS.USERS, seedUsers),
        setStorageItem(STORAGE_KEYS.STUDENTS, seedStudents),
        setStorageItem(STORAGE_KEYS.STAFF, seedStaff),
        setStorageItem(STORAGE_KEYS.COURSES, seedCourses),
        setStorageItem(STORAGE_KEYS.DEPARTMENTS, seedDepartments),
        setStorageItem(STORAGE_KEYS.APPLICATIONS, []),
        setStorageItem(STORAGE_KEYS.ATTENDANCE, allAttendance),
        setStorageItem(STORAGE_KEYS.ASSIGNMENTS, allAssignments),
        setStorageItem(STORAGE_KEYS.TIMETABLE, allTimetable),
        setStorageItem(STORAGE_KEYS.FEES, allFees),
        setStorageItem(STORAGE_KEYS.PAYMENTS, []),
        setStorageItem(STORAGE_KEYS.ANNOUNCEMENTS, allAnnouncements),
    ];

    if (!globalResults.every(Boolean)) return false;

    const studentResults = studentSeeds.flatMap((student) => [
        setStorageItem(
            studentStorageKey(student.studentId, "assignments"),
            student.assignments,
        ),
        setStorageItem(
            studentStorageKey(student.studentId, "attendance"),
            student.attendance,
        ),
        setStorageItem(
            studentStorageKey(student.studentId, "timetable"),
            student.timetable,
        ),
        setStorageItem(
            studentStorageKey(student.studentId, "fees"),
            student.fees,
        ),
        setStorageItem(
            studentStorageKey(student.studentId, "announcements"),
            student.announcements,
        ),
        setStorageItem(
            studentStorageKey(student.studentId, "resources"),
            student.resources,
        ),
    ]);

    if (!studentResults.every(Boolean)) return false;

    return setStorageItem(STORAGE_KEYS.INITIALIZED, true);
}

function ensureStudentData(
    studentId: string,
    suffix: string,
    data: unknown,
): boolean {
    const key = studentStorageKey(studentId, suffix);
    const existing = getStorageItem<unknown>(key, null);

    if (existing !== null) return true;

    return setStorageItem(key, data);
}