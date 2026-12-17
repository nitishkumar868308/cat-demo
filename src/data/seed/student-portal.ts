import type { Student } from "@/types/student";

export interface SeedAssignment {
    id: string;
    studentId: string;
    title: string;
    courseId: string;
    description: string;
    dueDate: string;
    status: "pending" | "submitted" | "graded" | "overdue";
    score?: number;
    maxScore?: number;
    submission?: string;
}

export interface SeedAttendance {
    id: string;
    studentId: string;
    date: string;
    courseName: string;
    courseCode: string;
    status: "present" | "absent" | "late";
}

export interface SeedTimetable {
    id: string;
    studentId: string;
    day: string;
    startTime: string;
    endTime: string;
    courseName: string;
    courseCode: string;
    venue: string;
    lecturer: string;
}

export interface SeedFee {
    id: string;
    studentId: string;
    description: string;
    amount: number;
    dueDate: string;
    status: "paid" | "pending" | "overdue";
}

export interface SeedAnnouncement {
    id: string;
    title: string;
    message: string;
    date: string;
    category: string;
    priority: "normal" | "important";
}

export interface SeedResource {
    id: string;
    title: string;
    description: string;
    courseName: string;
    type: string;
    url: string;
    date: string;
}

const commonAnnouncements: SeedAnnouncement[] = [
    {
        id: "announcement-001",
        title: "End of Semester Examination Notice",
        message:
            "Students are advised to check their examination timetable and ensure that all outstanding fee balances are cleared before the examination period.",
        date: "2026-12-15",
        category: "Examinations",
        priority: "important",
    },
    {
        id: "announcement-002",
        title: "Library Opening Hours",
        message:
            "The college library will remain open during the revision period. Students are encouraged to make use of the available study spaces and learning resources.",
        date: "2026-12-12",
        category: "Library",
        priority: "normal",
    },
    {
        id: "announcement-003",
        title: "Student Portal Reminder",
        message:
            "Please keep your student profile and contact information up to date. Check the portal regularly for academic updates.",
        date: "2026-12-10",
        category: "General",
        priority: "normal",
    },
    {
        id: "announcement-004",
        title: "Academic Consultation",
        message:
            "Students who need academic guidance can contact their course lecturers or visit their department during consultation hours.",
        date: "2026-12-08",
        category: "Academic",
        priority: "normal",
    },
];

const brianAssignments: SeedAssignment[] = [
    {
        id: "brian-assignment-001",
        studentId: "student-001",
        title: "Introduction to Programming - Practical",
        courseId: "course-001",
        description:
            "Create a simple student records application using basic programming concepts.",
        dueDate: "2026-12-22",
        status: "pending",
    },
    {
        id: "brian-assignment-002",
        studentId: "student-001",
        title: "Computer Systems Research",
        courseId: "course-001",
        description:
            "Prepare a short report explaining the main components of a computer system.",
        dueDate: "2026-12-20",
        status: "submitted",
        submission: "My computer systems research report.",
    },
    {
        id: "brian-assignment-003",
        studentId: "student-001",
        title: "Fundamentals of ICT",
        courseId: "course-001",
        description:
            "Explain the role of information technology in modern organisations.",
        dueDate: "2026-12-05",
        status: "graded",
        score: 82,
        maxScore: 100,
        submission: "ICT fundamentals assignment submitted.",
    },
    {
        id: "brian-assignment-004",
        studentId: "student-001",
        title: "Database Concepts",
        courseId: "course-001",
        description:
            "Explain relational databases, tables, primary keys and foreign keys.",
        dueDate: "2026-12-01",
        status: "graded",
        score: 76,
        maxScore: 100,
        submission: "Database concepts assignment submitted.",
    },
    {
        id: "brian-assignment-005",
        studentId: "student-001",
        title: "Web Design Exercise",
        courseId: "course-001",
        description:
            "Create a basic responsive webpage using HTML and CSS.",
        dueDate: "2026-12-14",
        status: "overdue",
    },
];

const graceAssignments: SeedAssignment[] = [
    {
        id: "grace-assignment-001",
        studentId: "student-002",
        title: "Principles of Business Management",
        courseId: "course-002",
        description:
            "Discuss the core functions of management in a business organisation.",
        dueDate: "2026-12-23",
        status: "pending",
    },
    {
        id: "grace-assignment-002",
        studentId: "student-002",
        title: "Business Communication",
        courseId: "course-002",
        description:
            "Prepare a professional business letter and explain its structure.",
        dueDate: "2026-12-18",
        status: "submitted",
        submission: "Business communication coursework submitted.",
    },
    {
        id: "grace-assignment-003",
        studentId: "student-002",
        title: "Introduction to Accounting",
        courseId: "course-002",
        description:
            "Prepare sample journal entries and a trial balance.",
        dueDate: "2026-12-04",
        status: "graded",
        score: 88,
        maxScore: 100,
        submission: "Accounting assignment submitted.",
    },
    {
        id: "grace-assignment-004",
        studentId: "student-002",
        title: "Entrepreneurship Studies",
        courseId: "course-002",
        description:
            "Identify a business opportunity and prepare a short business concept.",
        dueDate: "2026-12-02",
        status: "graded",
        score: 79,
        maxScore: 100,
        submission: "Entrepreneurship assignment submitted.",
    },
];

const brianAttendance: SeedAttendance[] = [
    { id: "ba-01", studentId: "student-001", date: "2026-12-01", courseName: "Introduction to Programming", courseCode: "ICT 101", status: "present" },
    { id: "ba-02", studentId: "student-001", date: "2026-12-02", courseName: "Computer Systems", courseCode: "ICT 102", status: "present" },
    { id: "ba-03", studentId: "student-001", date: "2026-12-03", courseName: "Database Fundamentals", courseCode: "ICT 103", status: "late" },
    { id: "ba-04", studentId: "student-001", date: "2026-12-04", courseName: "Communication Skills", courseCode: "COM 101", status: "present" },
    { id: "ba-05", studentId: "student-001", date: "2026-12-07", courseName: "Introduction to Programming", courseCode: "ICT 101", status: "present" },
    { id: "ba-06", studentId: "student-001", date: "2026-12-08", courseName: "Computer Systems", courseCode: "ICT 102", status: "absent" },
    { id: "ba-07", studentId: "student-001", date: "2026-12-09", courseName: "Database Fundamentals", courseCode: "ICT 103", status: "present" },
    { id: "ba-08", studentId: "student-001", date: "2026-12-10", courseName: "Communication Skills", courseCode: "COM 101", status: "present" },
    { id: "ba-09", studentId: "student-001", date: "2026-12-11", courseName: "Introduction to Programming", courseCode: "ICT 101", status: "present" },
    { id: "ba-10", studentId: "student-001", date: "2026-12-14", courseName: "Computer Systems", courseCode: "ICT 102", status: "present" },
];

const graceAttendance: SeedAttendance[] = [
    { id: "ga-01", studentId: "student-002", date: "2026-12-01", courseName: "Business Management", courseCode: "BUS 101", status: "present" },
    { id: "ga-02", studentId: "student-002", date: "2026-12-02", courseName: "Business Communication", courseCode: "BUS 102", status: "present" },
    { id: "ga-03", studentId: "student-002", date: "2026-12-03", courseName: "Introduction to Accounting", courseCode: "ACC 101", status: "present" },
    { id: "ga-04", studentId: "student-002", date: "2026-12-04", courseName: "Entrepreneurship", courseCode: "BUS 103", status: "late" },
    { id: "ga-05", studentId: "student-002", date: "2026-12-07", courseName: "Business Management", courseCode: "BUS 101", status: "present" },
    { id: "ga-06", studentId: "student-002", date: "2026-12-08", courseName: "Business Communication", courseCode: "BUS 102", status: "present" },
    { id: "ga-07", studentId: "student-002", date: "2026-12-09", courseName: "Introduction to Accounting", courseCode: "ACC 101", status: "absent" },
    { id: "ga-08", studentId: "student-002", date: "2026-12-10", courseName: "Entrepreneurship", courseCode: "BUS 103", status: "present" },
];

const brianTimetable: SeedTimetable[] = [
    { id: "bt-01", studentId: "student-001", day: "Monday", startTime: "08:00", endTime: "10:00", courseName: "Introduction to Programming", courseCode: "ICT 101", venue: "ICT Lab 1", lecturer: "Peter Mwangi" },
    { id: "bt-02", studentId: "student-001", day: "Monday", startTime: "10:30", endTime: "12:30", courseName: "Communication Skills", courseCode: "COM 101", venue: "Room A02", lecturer: "Mary Wanjiku" },
    { id: "bt-03", studentId: "student-001", day: "Tuesday", startTime: "08:00", endTime: "10:00", courseName: "Computer Systems", courseCode: "ICT 102", venue: "ICT Lab 2", lecturer: "Peter Mwangi" },
    { id: "bt-04", studentId: "student-001", day: "Tuesday", startTime: "10:30", endTime: "12:30", courseName: "Database Fundamentals", courseCode: "ICT 103", venue: "Room B04", lecturer: "James Otieno" },
    { id: "bt-05", studentId: "student-001", day: "Wednesday", startTime: "09:00", endTime: "11:00", courseName: "Introduction to Programming", courseCode: "ICT 101", venue: "ICT Lab 1", lecturer: "Peter Mwangi" },
    { id: "bt-06", studentId: "student-001", day: "Thursday", startTime: "08:00", endTime: "10:00", courseName: "Database Fundamentals", courseCode: "ICT 103", venue: "Room B04", lecturer: "James Otieno" },
    { id: "bt-07", studentId: "student-001", day: "Friday", startTime: "10:00", endTime: "12:00", courseName: "Computer Systems", courseCode: "ICT 102", venue: "ICT Lab 2", lecturer: "Peter Mwangi" },
];

const graceTimetable: SeedTimetable[] = [
    { id: "gt-01", studentId: "student-002", day: "Monday", startTime: "09:00", endTime: "11:00", courseName: "Business Management", courseCode: "BUS 101", venue: "Room C01", lecturer: "Mary Wanjiku" },
    { id: "gt-02", studentId: "student-002", day: "Monday", startTime: "11:30", endTime: "13:00", courseName: "Business Communication", courseCode: "BUS 102", venue: "Room C02", lecturer: "Grace Njeri" },
    { id: "gt-03", studentId: "student-002", day: "Tuesday", startTime: "09:00", endTime: "11:00", courseName: "Introduction to Accounting", courseCode: "ACC 101", venue: "Room C03", lecturer: "David Kamau" },
    { id: "gt-04", studentId: "student-002", day: "Wednesday", startTime: "10:00", endTime: "12:00", courseName: "Entrepreneurship", courseCode: "BUS 103", venue: "Room C01", lecturer: "Mary Wanjiku" },
    { id: "gt-05", studentId: "student-002", day: "Thursday", startTime: "09:00", endTime: "11:00", courseName: "Business Management", courseCode: "BUS 101", venue: "Room C01", lecturer: "Mary Wanjiku" },
    { id: "gt-06", studentId: "student-002", day: "Friday", startTime: "11:00", endTime: "13:00", courseName: "Introduction to Accounting", courseCode: "ACC 101", venue: "Room C03", lecturer: "David Kamau" },
];

const brianFees: SeedFee[] = [
    { id: "bf-01", studentId: "student-001", description: "Tuition Fee - Term 1", amount: 28000, dueDate: "2026-09-15", status: "paid" },
    { id: "bf-02", studentId: "student-001", description: "Registration Fee", amount: 2500, dueDate: "2026-09-10", status: "paid" },
    { id: "bf-03", studentId: "student-001", description: "Library and ICT Fee", amount: 3500, dueDate: "2026-10-01", status: "paid" },
    { id: "bf-04", studentId: "student-001", description: "Tuition Fee - Term 2", amount: 28000, dueDate: "2027-01-15", status: "pending" },
    { id: "bf-05", studentId: "student-001", description: "Examination Fee", amount: 4500, dueDate: "2026-12-20", status: "pending" },
];

const graceFees: SeedFee[] = [
    { id: "gf-01", studentId: "student-002", description: "Tuition Fee - Term 1", amount: 26000, dueDate: "2026-09-15", status: "paid" },
    { id: "gf-02", studentId: "student-002", description: "Registration Fee", amount: 2500, dueDate: "2026-09-10", status: "paid" },
    { id: "gf-03", studentId: "student-002", description: "Library and ICT Fee", amount: 3000, dueDate: "2026-10-01", status: "paid" },
    { id: "gf-04", studentId: "student-002", description: "Tuition Fee - Term 2", amount: 26000, dueDate: "2027-01-15", status: "pending" },
    { id: "gf-05", studentId: "student-002", description: "Examination Fee", amount: 4000, dueDate: "2026-12-20", status: "pending" },
];

const brianResources: SeedResource[] = [
    { id: "br-01", title: "Introduction to Programming Notes", description: "Lecture notes covering programming fundamentals and problem solving.", courseName: "Introduction to Programming", type: "PDF", url: "#", date: "2026-12-01" },
    { id: "br-02", title: "Computer Systems Study Guide", description: "Revision guide for computer hardware and operating systems.", courseName: "Computer Systems", type: "PDF", url: "#", date: "2026-12-03" },
    { id: "br-03", title: "Database Fundamentals Slides", description: "Class slides covering relational database concepts.", courseName: "Database Fundamentals", type: "Slides", url: "#", date: "2026-12-05" },
    { id: "br-04", title: "HTML and CSS Practice", description: "Practical exercises for building responsive web pages.", courseName: "Introduction to Programming", type: "Document", url: "#", date: "2026-12-08" },
];

const graceResources: SeedResource[] = [
    { id: "gr-01", title: "Business Management Notes", description: "Lecture notes on planning, organising and management.", courseName: "Business Management", type: "PDF", url: "#", date: "2026-12-01" },
    { id: "gr-02", title: "Business Communication Guide", description: "Guidance on professional writing and communication.", courseName: "Business Communication", type: "PDF", url: "#", date: "2026-12-03" },
    { id: "gr-03", title: "Accounting Practice Workbook", description: "Practice questions for basic accounting concepts.", courseName: "Introduction to Accounting", type: "Document", url: "#", date: "2026-12-05" },
    { id: "gr-04", title: "Entrepreneurship Slides", description: "Class presentation about identifying business opportunities.", courseName: "Entrepreneurship", type: "Slides", url: "#", date: "2026-12-08" },
];

const defaultAssignments = (student: Student): SeedAssignment[] => [
    {
        id: `${student.id}-assignment-001`,
        studentId: student.id,
        title: "Coursework 1 - Academic Skills",
        courseId: student.courseId,
        description: "Prepare a short coursework submission covering the key concepts studied this term.",
        dueDate: "2026-12-22",
        status: "pending",
    },
    {
        id: `${student.id}-assignment-002`,
        studentId: student.id,
        title: "Introduction to Your Programme",
        courseId: student.courseId,
        description: "Write a brief report about your programme and its practical applications.",
        dueDate: "2026-12-05",
        status: "graded",
        score: 80,
        maxScore: 100,
        submission: "Demo coursework submission.",
    },
];

const defaultAttendance = (student: Student): SeedAttendance[] =>
    Array.from({ length: 6 }, (_, index) => ({
        id: `${student.id}-attendance-${index + 1}`,
        studentId: student.id,
        date: `2026-12-${String(index + 1).padStart(2, "0")}`,
        courseName: "Programme Studies",
        courseCode: "GEN 101",
        status: (index === 4 ? "late" : "present") as SeedAttendance["status"],
    }));

const defaultTimetable = (student: Student): SeedTimetable[] => [
    {
        id: `${student.id}-timetable-001`,
        studentId: student.id,
        day: "Monday",
        startTime: "08:00",
        endTime: "10:00",
        courseName: "Programme Studies",
        courseCode: "GEN 101",
        venue: "Room A01",
        lecturer: "Demo Lecturer",
    },
    {
        id: `${student.id}-timetable-002`,
        studentId: student.id,
        day: "Wednesday",
        startTime: "10:00",
        endTime: "12:00",
        courseName: "Academic Skills",
        courseCode: "GEN 102",
        venue: "Room A02",
        lecturer: "Demo Lecturer",
    },
];

const defaultFees = (student: Student): SeedFee[] => [
    {
        id: `${student.id}-fee-001`,
        studentId: student.id,
        description: "Tuition Fee - Term 1",
        amount: 25000,
        dueDate: "2026-09-15",
        status: "paid",
    },
    {
        id: `${student.id}-fee-002`,
        studentId: student.id,
        description: "Tuition Fee - Term 2",
        amount: 25000,
        dueDate: "2027-01-15",
        status: "pending",
    },
];

const defaultResources = (student: Student): SeedResource[] => [
    {
        id: `${student.id}-resource-001`,
        title: "Student Learning Guide",
        description: "General academic guidance and study tips.",
        courseName: "General Studies",
        type: "PDF",
        url: "#",
        date: "2026-12-01",
    },
    {
        id: `${student.id}-resource-002`,
        title: "Semester Revision Material",
        description: "Revision material for the current semester.",
        courseName: "General Studies",
        type: "Document",
        url: "#",
        date: "2026-12-05",
    },
];

export function getStudentPortalSeed(student: Student) {
    switch (student.id) {
        case "student-001":
            return {
                assignments: brianAssignments,
                attendance: brianAttendance,
                timetable: brianTimetable,
                fees: brianFees,
                announcements: commonAnnouncements,
                resources: brianResources,
            };

        case "student-002":
            return {
                assignments: graceAssignments,
                attendance: graceAttendance,
                timetable: graceTimetable,
                fees: graceFees,
                announcements: commonAnnouncements,
                resources: graceResources,
            };

        default:
            return {
                assignments: defaultAssignments(student),
                attendance: defaultAttendance(student),
                timetable: defaultTimetable(student),
                fees: defaultFees(student),
                announcements: commonAnnouncements,
                resources: defaultResources(student),
            };
    }
}

export function getAllStudentPortalSeeds(students: Student[]) {
    return students.map((student) => ({
        studentId: student.id,
        ...getStudentPortalSeed(student),
    }));
}