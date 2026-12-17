
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Activity,
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    Bell,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Download,
    FileText,
    GraduationCap,
    LayoutDashboard,
    LoaderCircle,
    LogIn,
    Menu,
    Search,
    Settings,
    Wallet,
    X,
    ClipboardList,
    CircleHelp,
    UserRound,
    BookMarked,
    Megaphone,
    CreditCard,
    CalendarCheck,
    Upload,
    Eye,
    Filter,
    Mail,
    Phone,
    MapPin,
    Save,
    ChevronRight,
    File,
    ExternalLink,
    AlertCircle,
    Check,
    Clock,
    Sparkles,
} from "lucide-react";

import StudentShell from "@/components/student/student-shell";
import { STORAGE_KEYS } from "@/lib/storage/storage-keys";
import type { Student } from "@/types/student";
import type { Course } from "@/types/course";

type StudentSection =
    | "overview"
    | "courses"
    | "attendance"
    | "timetable"
    | "assignments"
    | "results"
    | "fees"
    | "resources"
    | "announcements"
    | "profile"
    | "settings";

interface StudentWorkspaceProps {
    section?: StudentSection;
    courseId?: string;
}

interface DemoSession {
    userId: string;
    name: string;
    email: string;
    role: string;
    linkedRecordId?: string;
}

interface Assignment {
    id: string;
    studentId?: string;
    title: string;
    courseId?: string;
    description?: string;
    dueDate: string;
    status: "pending" | "submitted" | "graded" | "overdue";
    score?: number;
    maxScore?: number;
    submission?: string;
}

interface AttendanceRecord {
    id: string;
    studentId?: string;
    date: string;
    courseName: string;
    courseCode?: string;
    status: "present" | "absent" | "late";
}

interface TimetableEntry {
    id: string;
    studentId?: string;
    day: string;
    startTime: string;
    endTime: string;
    courseName: string;
    courseCode?: string;
    venue: string;
    lecturer?: string;
}

interface FeeRecord {
    id: string;
    studentId?: string;
    description: string;
    amount: number;
    dueDate: string;
    status: "paid" | "pending" | "overdue";
}

interface Announcement {
    id: string;
    title: string;
    message: string;
    date: string;
    category?: string;
    priority?: "normal" | "important";
}

interface Resource {
    id: string;
    title: string;
    description?: string;
    courseName?: string;
    type?: string;
    url?: string;
    date?: string;
}

const sectionInfo: Record<
    StudentSection,
    { title: string; subtitle: string; icon: typeof LayoutDashboard }
> = {
    overview: {
        title: "Student Dashboard",
        subtitle: "Your learning journey at a glance.",
        icon: LayoutDashboard,
    },
    courses: {
        title: "My Courses",
        subtitle: "Explore your enrolled programme and course information.",
        icon: BookOpen,
    },
    attendance: {
        title: "Attendance",
        subtitle: "Keep track of your class attendance and participation.",
        icon: CalendarCheck,
    },
    timetable: {
        title: "Class Timetable",
        subtitle: "Your weekly class schedule and upcoming sessions.",
        icon: CalendarDays,
    },
    assignments: {
        title: "Assignments",
        subtitle: "Manage coursework, deadlines and submissions.",
        icon: ClipboardList,
    },
    results: {
        title: "Academic Results",
        subtitle: "Review your assessment performance and grades.",
        icon: GraduationCap,
    },
    fees: {
        title: "Fees & Payments",
        subtitle: "View your fee statement and payment history.",
        icon: Wallet,
    },
    resources: {
        title: "Learning Resources",
        subtitle: "Access study materials shared with your class.",
        icon: BookMarked,
    },
    announcements: {
        title: "Announcements",
        subtitle: "Important updates and notices from the college.",
        icon: Megaphone,
    },
    profile: {
        title: "My Profile",
        subtitle: "Manage your personal and academic information.",
        icon: UserRound,
    },
    settings: {
        title: "Settings",
        subtitle: "Personalise your student portal preferences.",
        icon: Settings,
    },
};

const studentStorageKey = (studentId: string, suffix: string) =>
    `cat_student_${studentId}_${suffix}`;

function readStorage<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function writeStorage<T>(key: string, value: T) {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(key, JSON.stringify(value));
        window.dispatchEvent(new Event("storage"));
    } catch {
        toast.error("Unable to save your changes.");
    }
}

function formatDate(value?: string) {
    if (!value) return "Not available";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat("en-KE", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(date);
}

function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(value);
}

function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
}

function StatusBadge({ status }: { status: string }) {
    const normalized = status.toLowerCase();

    const styles: Record<string, string> = {
        present: "bg-emerald-100 text-emerald-800",
        paid: "bg-emerald-100 text-emerald-800",
        submitted: "bg-emerald-100 text-emerald-800",
        graded: "bg-emerald-100 text-emerald-800",
        active: "bg-emerald-100 text-emerald-800",
        pending: "bg-amber-100 text-amber-800",
        late: "bg-amber-100 text-amber-800",
        important: "bg-amber-100 text-amber-800",
        absent: "bg-red-100 text-red-800",
        overdue: "bg-red-100 text-red-800",
        inactive: "bg-stone-100 text-stone-700",
    };

    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[normalized] ?? "bg-stone-100 text-stone-700"
                }`}
        >
            {status}
        </span>
    );
}

function SectionHeading({
    title,
    description,
    action,
}: {
    title: string;
    description?: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h2 className="text-xl font-bold" style={{ color: "var(--sp-text)" }}>
                    {title}
                </h2>
                {description && (
                    <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>
                        {description}
                    </p>
                )}
            </div>
            {action}
        </div>
    );
}

function EmptyState({
    title,
    description,
    icon: Icon = FileText,
}: {
    title: string;
    description: string;
    icon?: typeof FileText;
}) {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center"
            style={{ borderColor: "var(--sp-border)" }}>
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                <Icon size={25} />
            </div>
            <h3 className="font-semibold" style={{ color: "var(--sp-text)" }}>
                {title}
            </h3>
            <p className="mt-2 max-w-sm text-sm" style={{ color: "var(--sp-muted)" }}>
                {description}
            </p>
        </div>
    );
}

function MetricCard({
    label,
    value,
    helper,
    icon: Icon,
    trend,
}: {
    label: string;
    value: string;
    helper: string;
    icon: typeof BookOpen;
    trend?: string;
}) {
    return (
        <div className="rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-medium" style={{ color: "var(--sp-muted)" }}>
                        {label}
                    </p>
                    <p className="mt-3 text-2xl font-bold tracking-tight"
                        style={{ color: "var(--sp-text)" }}>
                        {value}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: "var(--sp-muted)" }}>
                        {helper}
                    </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                    <Icon size={21} />
                </div>
            </div>
            {trend && (
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold"
                    style={{ color: "var(--sp-success)" }}>
                    <ArrowUpRight size={14} />
                    {trend}
                </div>
            )}
        </div>
    );
}

function Modal({
    title,
    onClose,
    children,
}: {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}>
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border p-6 shadow-2xl"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <div className="mb-5 flex items-center justify-between gap-4">
                    <h3 className="text-lg font-bold" style={{ color: "var(--sp-text)" }}>
                        {title}
                    </h3>
                    <button type="button" onClick={onClose}
                        className="rounded-lg p-2 hover:bg-black/5"
                        aria-label="Close modal">
                        <X size={19} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

export default function StudentWorkspace({
    section = "overview",
    courseId,
}: StudentWorkspaceProps) {
    const [session, setSession] = useState<DemoSession | null>(null);
    const [student, setStudent] = useState<Student | null>(null);
    const [courses, setCourses] = useState<Course[]>([]);
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
    const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
    const [fees, setFees] = useState<FeeRecord[]>([]);
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [modal, setModal] = useState<"assignment" | "profile" | null>(null);
    const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

    const loadWorkspace = useCallback(() => {
        const currentSession = readStorage<DemoSession | null>(
            STORAGE_KEYS.SESSION,
            null,
        );

        setSession(currentSession);

        const allStudents = readStorage<Student[]>(STORAGE_KEYS.STUDENTS, []);
        const allCourses = readStorage<Course[]>(STORAGE_KEYS.COURSES, []);

        const currentStudent =
            allStudents.find((item) => item.id === currentSession?.linkedRecordId) ??
            allStudents.find((item) => item.email === currentSession?.email) ??
            null;

        setStudent(currentStudent);
        setCourses(allCourses);

        if (currentStudent) {
            const id = currentStudent.id;

            setAssignments(
                readStorage<Assignment[]>(
                    studentStorageKey(id, "assignments"),
                    readStorage<Assignment[]>(STORAGE_KEYS.ASSIGNMENTS, []).filter(
                        (item) => !item.studentId || item.studentId === id,
                    ),
                ),
            );

            setAttendance(
                readStorage<AttendanceRecord[]>(
                    studentStorageKey(id, "attendance"),
                    readStorage<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, []).filter(
                        (item) => !item.studentId || item.studentId === id,
                    ),
                ),
            );

            setTimetable(
                readStorage<TimetableEntry[]>(
                    studentStorageKey(id, "timetable"),
                    readStorage<TimetableEntry[]>(STORAGE_KEYS.TIMETABLE, []).filter(
                        (item) => !item.studentId || item.studentId === id,
                    ),
                ),
            );

            setFees(
                readStorage<FeeRecord[]>(
                    studentStorageKey(id, "fees"),
                    readStorage<FeeRecord[]>(STORAGE_KEYS.FEES, []).filter(
                        (item) => !item.studentId || item.studentId === id,
                    ),
                ),
            );

            setAnnouncements(
                readStorage<Announcement[]>(
                    studentStorageKey(id, "announcements"),
                    readStorage<Announcement[]>(STORAGE_KEYS.ANNOUNCEMENTS, []),
                ),
            );

            setResources(
                readStorage<Resource[]>(
                    studentStorageKey(id, "resources"),
                    [],
                ),
            );
        }

        setLoading(false);
    }, []);

    useEffect(() => {
        loadWorkspace();
    }, [loadWorkspace]);

    const enrolledCourse = useMemo(
        () => courses.find((course) => course.id === student?.courseId) ?? null,
        [courses, student],
    );

    const visibleCourses = useMemo(
        () => courses.filter((course) => course.id === student?.courseId),
        [courses, student],
    );

    const filteredAssignments = useMemo(() => {
        return assignments.filter((item) => {
            const matchesSearch = `${item.title} ${item.description ?? ""}`
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesFilter = filter === "all" || item.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [assignments, search, filter]);

    const attendancePercentage = useMemo(() => {
        if (!attendance.length) return 0;

        const present = attendance.filter(
            (item) => item.status === "present" || item.status === "late",
        ).length;

        return Math.round((present / attendance.length) * 100);
    }, [attendance]);

    const outstandingFees = fees
        .filter((item) => item.status !== "paid")
        .reduce((total, item) => total + item.amount, 0);

    const completedAssignments = assignments.filter(
        (item) => item.status === "submitted" || item.status === "graded",
    ).length;

    const page = sectionInfo[section] ?? sectionInfo.overview;
    const PageIcon = page.icon;

    const persistAssignments = (next: Assignment[]) => {
        setAssignments(next);

        if (student) {
            writeStorage(studentStorageKey(student.id, "assignments"), next);
        }
    };

    const handleAssignmentSubmit = (values: { submission: string }) => {
        if (!selectedAssignment || !student) return;

        const next = assignments.map((item) =>
            item.id === selectedAssignment.id
                ? {
                    ...item,
                    status: "submitted" as const,
                    submission: values.submission,
                }
                : item,
        );

        persistAssignments(next);
        setModal(null);
        setSelectedAssignment(null);
        toast.success("Assignment submitted successfully.");
    };

    const saveProfile = (values: {
        phone: string;
        county: string;
        emergencyContact: string;
    }) => {
        if (!student) return;

        const nextStudent = {
            ...student,
            phone: values.phone,
            county: values.county,
            emergencyContact: values.emergencyContact,
        };

        const allStudents = readStorage<Student[]>(STORAGE_KEYS.STUDENTS, []);
        writeStorage(
            STORAGE_KEYS.STUDENTS,
            allStudents.map((item) =>
                item.id === student.id ? nextStudent : item,
            ),
        );

        setStudent(nextStudent);
        setModal(null);
        toast.success("Profile updated.");
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center"
                style={{ background: "var(--sp-bg)" }}>
                <LoaderCircle className="animate-spin" size={32}
                    style={{ color: "var(--sp-primary)" }} />
            </div>
        );
    }

    if (!session || session.role !== "student") {
        return (
            <div className="flex min-h-[70vh] items-center justify-center p-6"
                style={{ background: "var(--sp-bg)" }}>
                <div className="max-w-md rounded-2xl border p-8 text-center"
                    style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
                        style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                        <LogIn size={25} />
                    </div>
                    <h2 className="text-xl font-bold" style={{ color: "var(--sp-text)" }}>
                        Student login required
                    </h2>
                    <p className="mt-2 text-sm" style={{ color: "var(--sp-muted)" }}>
                        Please sign in with your student account to access this portal.
                    </p>
                    <Link href="/login"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                        style={{ background: "var(--sp-primary)" }}>
                        Go to login <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        );
    }

    const renderOverview = () => (
        <div className="space-y-7">
            <div className="relative overflow-hidden rounded-3xl p-6 text-white sm:p-8"
                style={{
                    background:
                        "linear-gradient(115deg, #702D3B 0%, #8D3D43 55%, #A94F43 100%)",
                }}>
                <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
                <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full border-[30px] border-white/10" />
                <div className="relative z-10 max-w-2xl">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
                        <Sparkles size={14} />
                        Student learning space
                    </div>
                    <p className="text-sm text-white/75">{getGreeting()},</p>
                    <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                        {student?.firstName ?? session.name}
                    </h1>
                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/80">
                        Welcome to your CAT student portal. Keep track of your classes,
                        coursework, academic progress and important college updates.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link href="/student/courses"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold"
                            style={{ color: "#702D3B" }}>
                            View my course <ArrowRight size={16} />
                        </Link>
                        <Link href="/student/timetable"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white">
                            <CalendarDays size={16} /> Class timetable
                        </Link>
                    </div>
                </div>
                <div className="absolute bottom-6 right-8 hidden opacity-20 md:block">
                    <GraduationCap size={130} strokeWidth={1} />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard label="My Programme"
                    value={enrolledCourse?.code ?? "—"}
                    helper={enrolledCourse?.name ?? "Programme not assigned"}
                    icon={BookOpen} />
                <MetricCard label="Attendance"
                    value={`${attendancePercentage}%`}
                    helper={`${attendance.length} recorded sessions`}
                    icon={CalendarCheck} />
                <MetricCard label="Assignments"
                    value={`${completedAssignments}/${assignments.length}`}
                    helper="Submitted or graded"
                    icon={ClipboardList} />
                <MetricCard label="Fee Balance"
                    value={formatCurrency(outstandingFees)}
                    helper="Outstanding amount"
                    icon={Wallet} />
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
                <div className="rounded-2xl border p-5 sm:p-6"
                    style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                    <SectionHeading title="Upcoming assignments"
                        description="Stay ahead of your coursework deadlines."
                        action={
                            <Link href="/student/assignments"
                                className="inline-flex items-center gap-1 text-sm font-semibold"
                                style={{ color: "var(--sp-primary)" }}>
                                View all <ArrowRight size={15} />
                            </Link>
                        } />
                    {assignments.length ? (
                        <div className="space-y-3">
                            {assignments.slice(0, 4).map((item) => (
                                <div key={item.id}
                                    className="flex flex-col justify-between gap-3 rounded-xl p-4 sm:flex-row sm:items-center"
                                    style={{ background: "var(--sp-bg)" }}>
                                    <div className="flex items-start gap-3">
                                        <div className="rounded-xl p-2.5"
                                            style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                                            <FileText size={19} />
                                        </div>
                                        <div>
                                            <p className="font-semibold" style={{ color: "var(--sp-text)" }}>
                                                {item.title}
                                            </p>
                                            <p className="mt-1 text-xs" style={{ color: "var(--sp-muted)" }}>
                                                Due {formatDate(item.dueDate)}
                                            </p>
                                        </div>
                                    </div>
                                    <StatusBadge status={item.status} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <EmptyState title="No assignments yet"
                            description="New assignments from your lecturers will appear here."
                            icon={ClipboardList} />
                    )}
                </div>

                <div className="rounded-2xl border p-5 sm:p-6"
                    style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                    <SectionHeading title="College updates"
                        description="Latest notices and announcements."
                        action={
                            <Link href="/student/announcements"
                                className="text-sm font-semibold"
                                style={{ color: "var(--sp-primary)" }}>
                                View all
                            </Link>
                        } />
                    {announcements.length ? (
                        <div className="space-y-4">
                            {announcements.slice(0, 4).map((item) => (
                                <div key={item.id} className="flex gap-3">
                                    <div className="mt-0.5 rounded-xl p-2"
                                        style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                                        <Bell size={17} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-semibold" style={{ color: "var(--sp-text)" }}>
                                            {item.title}
                                        </p>
                                        <p className="mt-1 line-clamp-2 text-sm"
                                            style={{ color: "var(--sp-muted)" }}>
                                            {item.message}
                                        </p>
                                        <p className="mt-2 text-xs" style={{ color: "var(--sp-muted)" }}>
                                            {formatDate(item.date)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <EmptyState title="No new announcements"
                            description="College notices and important updates will appear here."
                            icon={Megaphone} />
                    )}
                </div>
            </div>

            <div className="rounded-2xl border p-5 sm:p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <SectionHeading title="Quick access"
                    description="Jump straight to the tools you use most." />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {[
                        { label: "My courses", href: "/student/courses", icon: BookOpen },
                        { label: "Assignments", href: "/student/assignments", icon: ClipboardList },
                        { label: "Timetable", href: "/student/timetable", icon: CalendarDays },
                        { label: "Fee statement", href: "/student/fees", icon: Wallet },
                    ].map((item) => (
                        <Link key={item.label} href={item.href}
                            className="group rounded-xl border p-4 transition hover:-translate-y-0.5"
                            style={{ borderColor: "var(--sp-border)", background: "var(--sp-bg)" }}>
                            <item.icon size={22} style={{ color: "var(--sp-primary)" }} />
                            <p className="mt-3 text-sm font-semibold" style={{ color: "var(--sp-text)" }}>
                                {item.label}
                            </p>
                            <div className="mt-2 flex justify-end">
                                <ArrowRight size={15} style={{ color: "var(--sp-muted)" }} />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderCourses = () => {
        const course = courseId
            ? courses.find((item) => item.id === courseId && item.id === student?.courseId)
            : enrolledCourse;

        if (!course) {
            return (
                <EmptyState title="No enrolled course found"
                    description="Your assigned programme will appear here once it has been linked to your student record."
                    icon={BookOpen} />
            );
        }

        return (
            <div className="space-y-6">
                <div className="overflow-hidden rounded-2xl border"
                    style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                    <div className="relative h-48 sm:h-64"
                        style={{
                            background:
                                "linear-gradient(120deg, #702D3B, #A94F43)",
                        }}>
                        {course.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={course.image} alt={course.name}
                                className="h-full w-full object-cover opacity-50" />
                        )}
                        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                            <span className="mb-2 w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold capitalize">
                                {course.level.replace("-", " ")}
                            </span>
                            <h2 className="text-2xl font-bold sm:text-3xl">{course.name}</h2>
                            <p className="mt-1 text-sm text-white/80">{course.code}</p>
                        </div>
                    </div>
                    <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ["Duration", course.duration],
                            ["Study mode", student?.studyMode.replace("-", " ") ?? "—"],
                            ["Year of study", `Year ${student?.yearOfStudy ?? "—"}`],
                            ["Tuition fee", formatCurrency(course.tuitionFee)],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <p className="text-xs" style={{ color: "var(--sp-muted)" }}>{label}</p>
                                <p className="mt-1 font-semibold capitalize" style={{ color: "var(--sp-text)" }}>{value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border p-6"
                    style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                    <h3 className="text-lg font-bold" style={{ color: "var(--sp-text)" }}>
                        Programme overview
                    </h3>
                    <p className="mt-3 text-sm leading-7" style={{ color: "var(--sp-muted)" }}>
                        {course.description || "Programme information will be provided by the college."}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        {course.studyModes.map((mode) => (
                            <span key={mode} className="rounded-full px-3 py-1.5 text-xs font-semibold capitalize"
                                style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                                {mode.replace("-", " ")}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const renderAttendance = () => (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
                <MetricCard label="Attendance rate" value={`${attendancePercentage}%`}
                    helper="Based on recorded sessions" icon={Activity} />
                <MetricCard label="Present sessions"
                    value={String(attendance.filter((item) => item.status === "present").length)}
                    helper="Marked present" icon={CheckCircle2} />
                <MetricCard label="Absent sessions"
                    value={String(attendance.filter((item) => item.status === "absent").length)}
                    helper="Marked absent" icon={AlertCircle} />
            </div>
            <div className="rounded-2xl border p-5 sm:p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <SectionHeading title="Attendance history"
                    description="Your recorded class attendance." />
                {attendance.length ? (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px] text-left text-sm">
                            <thead>
                                <tr style={{ color: "var(--sp-muted)" }}>
                                    <th className="px-3 py-3 font-medium">Date</th>
                                    <th className="px-3 py-3 font-medium">Course</th>
                                    <th className="px-3 py-3 font-medium">Code</th>
                                    <th className="px-3 py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendance.map((item) => (
                                    <tr key={item.id} className="border-t"
                                        style={{ borderColor: "var(--sp-border)", color: "var(--sp-text)" }}>
                                        <td className="px-3 py-4">{formatDate(item.date)}</td>
                                        <td className="px-3 py-4 font-medium">{item.courseName}</td>
                                        <td className="px-3 py-4">{item.courseCode ?? "—"}</td>
                                        <td className="px-3 py-4"><StatusBadge status={item.status} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <EmptyState title="Attendance records not available"
                        description="Your attendance records will appear here when they are added by the college."
                        icon={CalendarCheck} />
                )}
            </div>
        </div>
    );

    const renderTimetable = () => {
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

        return (
            <div className="rounded-2xl border p-5 sm:p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <SectionHeading title="Weekly class schedule"
                    description="Your scheduled classes for the week." />
                {timetable.length ? (
                    <div className="grid gap-5 md:grid-cols-2">
                        {days.map((day) => {
                            const entries = timetable
                                .filter((item) => item.day.toLowerCase() === day.toLowerCase())
                                .sort((a, b) => a.startTime.localeCompare(b.startTime));

                            if (!entries.length) return null;

                            return (
                                <div key={day} className="rounded-xl p-4"
                                    style={{ background: "var(--sp-bg)" }}>
                                    <h3 className="mb-3 font-bold" style={{ color: "var(--sp-text)" }}>{day}</h3>
                                    <div className="space-y-3">
                                        {entries.map((item) => (
                                            <div key={item.id} className="rounded-xl border bg-white/50 p-4"
                                                style={{ borderColor: "var(--sp-border)" }}>
                                                <div className="flex items-center justify-between gap-2">
                                                    <p className="font-semibold" style={{ color: "var(--sp-text)" }}>{item.courseName}</p>
                                                    <span className="text-xs font-semibold" style={{ color: "var(--sp-primary)" }}>{item.courseCode}</span>
                                                </div>
                                                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs"
                                                    style={{ color: "var(--sp-muted)" }}>
                                                    <span className="inline-flex items-center gap-1"><Clock3 size={13} />{item.startTime} – {item.endTime}</span>
                                                    <span className="inline-flex items-center gap-1"><MapPin size={13} />{item.venue}</span>
                                                </div>
                                                {item.lecturer && <p className="mt-2 text-xs" style={{ color: "var(--sp-muted)" }}>Lecturer: {item.lecturer}</p>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <EmptyState title="Timetable not published"
                        description="Your class schedule will appear here once it has been published."
                        icon={CalendarDays} />
                )}
            </div>
        );
    };

    const renderAssignments = () => (
        <div className="rounded-2xl border p-5 sm:p-6"
            style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
            <SectionHeading title="Your assignments"
                description="Search assignments and check their submission status." />
            <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{ color: "var(--sp-muted)" }} />
                    <input value={search} onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search assignments..."
                        className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none"
                        style={{ background: "var(--sp-bg)", borderColor: "var(--sp-border)", color: "var(--sp-text)" }} />
                </div>
                <div className="relative">
                    <Filter size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                        style={{ color: "var(--sp-muted)" }} />
                    <select value={filter} onChange={(event) => setFilter(event.target.value)}
                        className="w-full rounded-xl border py-3 pl-9 pr-8 text-sm outline-none sm:w-44"
                        style={{ background: "var(--sp-bg)", borderColor: "var(--sp-border)", color: "var(--sp-text)" }}>
                        <option value="all">All statuses</option>
                        <option value="pending">Pending</option>
                        <option value="submitted">Submitted</option>
                        <option value="graded">Graded</option>
                        <option value="overdue">Overdue</option>
                    </select>
                </div>
            </div>
            {filteredAssignments.length ? (
                <div className="space-y-3">
                    {filteredAssignments.map((item) => (
                        <div key={item.id} className="flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
                            style={{ borderColor: "var(--sp-border)" }}>
                            <div className="flex items-start gap-3">
                                <div className="rounded-xl p-3"
                                    style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold" style={{ color: "var(--sp-text)" }}>{item.title}</h3>
                                    <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>
                                        {item.description || "No additional instructions provided."}
                                    </p>
                                    <p className="mt-2 text-xs" style={{ color: "var(--sp-muted)" }}>
                                        Due: {formatDate(item.dueDate)}
                                        {typeof item.score === "number" && ` • Score: ${item.score}/${item.maxScore ?? 100}`}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <StatusBadge status={item.status} />
                                {item.status === "pending" || item.status === "overdue" ? (
                                    <button type="button"
                                        onClick={() => {
                                            setSelectedAssignment(item);
                                            setModal("assignment");
                                        }}
                                        className="rounded-xl px-4 py-2 text-xs font-semibold text-white"
                                        style={{ background: "var(--sp-primary)" }}>
                                        Submit
                                    </button>
                                ) : (
                                    <button type="button" onClick={() => {
                                        setSelectedAssignment(item);
                                        setModal("assignment");
                                    }}
                                        className="rounded-xl border px-3 py-2 text-xs font-semibold"
                                        style={{ borderColor: "var(--sp-border)", color: "var(--sp-primary)" }}>
                                        View
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <EmptyState title="No assignments found"
                    description="There are no assignments matching your search or selected filter."
                    icon={ClipboardList} />
            )}
        </div>
    );

    const renderResults = () => {
        const graded = assignments.filter((item) => item.status === "graded" && typeof item.score === "number");
        const average = graded.length
            ? Math.round(graded.reduce((total, item) => total + (item.score ?? 0), 0) / graded.length)
            : 0;

        return (
            <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-3">
                    <MetricCard label="Graded assessments" value={String(graded.length)}
                        helper="Assignments with published scores" icon={FileText} />
                    <MetricCard label="Average score" value={graded.length ? `${average}%` : "—"}
                        helper="Based on available scores" icon={Activity} />
                    <MetricCard label="Course" value={enrolledCourse?.code ?? "—"}
                        helper={enrolledCourse?.name ?? "Programme not assigned"} icon={GraduationCap} />
                </div>
                <div className="rounded-2xl border p-5 sm:p-6"
                    style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                    <SectionHeading title="Assessment results"
                        description="Results are displayed when they are released by your lecturers." />
                    {graded.length ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[500px] text-left text-sm">
                                <thead>
                                    <tr style={{ color: "var(--sp-muted)" }}>
                                        <th className="px-3 py-3 font-medium">Assessment</th>
                                        <th className="px-3 py-3 font-medium">Due date</th>
                                        <th className="px-3 py-3 font-medium">Score</th>
                                        <th className="px-3 py-3 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {graded.map((item) => (
                                        <tr key={item.id} className="border-t"
                                            style={{ borderColor: "var(--sp-border)", color: "var(--sp-text)" }}>
                                            <td className="px-3 py-4 font-medium">{item.title}</td>
                                            <td className="px-3 py-4">{formatDate(item.dueDate)}</td>
                                            <td className="px-3 py-4 font-semibold">{item.score}/{item.maxScore ?? 100}</td>
                                            <td className="px-3 py-4"><StatusBadge status="graded" /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <EmptyState title="No results published yet"
                            description="Your released assessment results will be listed here."
                            icon={GraduationCap} />
                    )}
                </div>
            </div>
        );
    };

    const renderFees = () => (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
                <MetricCard label="Outstanding balance" value={formatCurrency(outstandingFees)}
                    helper="Pending and overdue fees" icon={Wallet} />
                <MetricCard label="Paid fees"
                    value={formatCurrency(fees.filter((item) => item.status === "paid").reduce((sum, item) => sum + item.amount, 0))}
                    helper="Recorded payments" icon={CheckCircle2} />
                <MetricCard label="Fee items" value={String(fees.length)}
                    helper="Items on your statement" icon={CreditCard} />
            </div>
            <div className="rounded-2xl border p-5 sm:p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <SectionHeading title="Fee statement"
                    description="Review your fee items and their current status." />
                {fees.length ? (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px] text-left text-sm">
                            <thead>
                                <tr style={{ color: "var(--sp-muted)" }}>
                                    <th className="px-3 py-3 font-medium">Description</th>
                                    <th className="px-3 py-3 font-medium">Due date</th>
                                    <th className="px-3 py-3 font-medium">Amount</th>
                                    <th className="px-3 py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fees.map((item) => (
                                    <tr key={item.id} className="border-t"
                                        style={{ borderColor: "var(--sp-border)", color: "var(--sp-text)" }}>
                                        <td className="px-3 py-4 font-medium">{item.description}</td>
                                        <td className="px-3 py-4">{formatDate(item.dueDate)}</td>
                                        <td className="px-3 py-4 font-semibold">{formatCurrency(item.amount)}</td>
                                        <td className="px-3 py-4"><StatusBadge status={item.status} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <EmptyState title="Fee statement not available"
                        description="Your fee statement will appear here when the finance office adds it to your record."
                        icon={Wallet} />
                )}
                <p className="mt-5 flex items-start gap-2 rounded-xl p-4 text-xs leading-5"
                    style={{ background: "var(--sp-hover)", color: "var(--sp-muted)" }}>
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    This is a demonstration portal. Online fee payments are not enabled in this local prototype.
                </p>
            </div>
        </div>
    );

    const renderResources = () => {
        const visibleResources = resources.filter((item) =>
            `${item.title} ${item.description ?? ""} ${item.courseName ?? ""}`
                .toLowerCase()
                .includes(search.toLowerCase()),
        );

        return (
            <div className="rounded-2xl border p-5 sm:p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <SectionHeading title="Study materials"
                    description="Learning resources shared for your programme." />
                <div className="relative mb-5">
                    <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2"
                        style={{ color: "var(--sp-muted)" }} />
                    <input value={search} onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search learning materials..."
                        className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none"
                        style={{ background: "var(--sp-bg)", borderColor: "var(--sp-border)", color: "var(--sp-text)" }} />
                </div>
                {visibleResources.length ? (
                    <div className="grid gap-4 md:grid-cols-2">
                        {visibleResources.map((item) => (
                            <div key={item.id} className="rounded-xl border p-4"
                                style={{ borderColor: "var(--sp-border)" }}>
                                <div className="flex items-start justify-between">
                                    <div className="rounded-xl p-3"
                                        style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                                        <File size={21} />
                                    </div>
                                    <span className="rounded-full px-3 py-1 text-xs font-semibold"
                                        style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                                        {item.type ?? "Resource"}
                                    </span>
                                </div>
                                <h3 className="mt-4 font-semibold" style={{ color: "var(--sp-text)" }}>{item.title}</h3>
                                <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>
                                    {item.description ?? item.courseName ?? "Study material"}
                                </p>
                                {item.url && (
                                    <a href={item.url} target="_blank" rel="noreferrer"
                                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                                        style={{ color: "var(--sp-primary)" }}>
                                        Open resource <ExternalLink size={15} />
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState title="No learning resources yet"
                        description="Study notes, documents and other materials shared by lecturers will appear here."
                        icon={BookMarked} />
                )}
            </div>
        );
    };

    const renderAnnouncements = () => (
        <div className="space-y-4">
            {announcements.length ? announcements.map((item) => (
                <article key={item.id} className="rounded-2xl border p-5 sm:p-6"
                    style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold"
                            style={{ color: "var(--sp-primary)" }}>
                            <Megaphone size={15} />
                            {item.category ?? "College notice"}
                        </span>
                        <div className="flex items-center gap-2">
                            {item.priority === "important" && <StatusBadge status="important" />}
                            <span className="text-xs" style={{ color: "var(--sp-muted)" }}>{formatDate(item.date)}</span>
                        </div>
                    </div>
                    <h3 className="mt-3 text-lg font-bold" style={{ color: "var(--sp-text)" }}>{item.title}</h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7"
                        style={{ color: "var(--sp-muted)" }}>{item.message}</p>
                </article>
            )) : (
                <EmptyState title="No announcements available"
                    description="When the college publishes a notice, it will be displayed here."
                    icon={Megaphone} />
            )}
        </div>
    );

    const renderProfile = () => (
        <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
            <div className="rounded-2xl border p-6 text-center"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full text-3xl font-bold text-white"
                    style={{ background: "var(--sp-primary)" }}>
                    {(student?.firstName?.[0] ?? session.name[0] ?? "S").toUpperCase()}
                    {(student?.lastName?.[0] ?? "").toUpperCase()}
                </div>
                <h2 className="mt-4 text-xl font-bold" style={{ color: "var(--sp-text)" }}>
                    {student ? `${student.firstName} ${student.lastName}` : session.name}
                </h2>
                <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>{session.email}</p>
                <div className="mt-5 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
                    style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                    Student
                </div>
                <button type="button" onClick={() => setModal("profile")}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
                    style={{ background: "var(--sp-primary)" }}>
                    <Save size={16} /> Edit contact details
                </button>
            </div>

            <div className="rounded-2xl border p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <h3 className="text-lg font-bold" style={{ color: "var(--sp-text)" }}>Personal information</h3>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {[
                        ["Admission number", student?.admissionNumber],
                        ["Email address", student?.email ?? session.email],
                        ["Phone number", student?.phone],
                        ["Gender", student?.gender],
                        ["Date of birth", formatDate(student?.dateOfBirth)],
                        ["County", student?.county],
                        ["Admission date", formatDate(student?.admissionDate)],
                        ["Study mode", student?.studyMode.replace("-", " ")],
                        ["Intake", student?.intake],
                        ["Year of study", student ? `Year ${student.yearOfStudy}` : undefined],
                        ["Emergency contact", student?.emergencyContact],
                    ].map(([label, value]) => (
                        <div key={label}>
                            <p className="text-xs" style={{ color: "var(--sp-muted)" }}>{label}</p>
                            <p className="mt-1 text-sm font-semibold capitalize"
                                style={{ color: "var(--sp-text)" }}>{value || "Not provided"}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderSettings = () => (
        <div className="space-y-5">
            <div className="rounded-2xl border p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <h3 className="font-bold" style={{ color: "var(--sp-text)" }}>Portal preferences</h3>
                <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>
                    Your portal uses the selected website appearance.
                </p>
                <div className="mt-5 flex items-start gap-3 rounded-xl p-4"
                    style={{ background: "var(--sp-hover)" }}>
                    <Settings size={19} style={{ color: "var(--sp-primary)" }} />
                    <div>
                        <p className="text-sm font-semibold" style={{ color: "var(--sp-text)" }}>Appearance</p>
                        <p className="mt-1 text-xs" style={{ color: "var(--sp-muted)" }}>
                            Use the theme control in the student portal header to switch between light and dark mode.
                        </p>
                    </div>
                </div>
            </div>
            <div className="rounded-2xl border p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <h3 className="font-bold" style={{ color: "var(--sp-text)" }}>Account information</h3>
                <div className="mt-4 space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-4">
                        <span style={{ color: "var(--sp-muted)" }}>Signed in as</span>
                        <span className="font-medium" style={{ color: "var(--sp-text)" }}>{session.email}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                        <span style={{ color: "var(--sp-muted)" }}>Account role</span>
                        <span className="font-medium capitalize" style={{ color: "var(--sp-text)" }}>{session.role}</span>
                    </div>
                </div>
            </div>
            <div className="rounded-2xl border p-6"
                style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)" }}>
                <div className="flex items-start gap-3">
                    <CircleHelp size={20} style={{ color: "var(--sp-primary)" }} />
                    <div>
                        <h3 className="font-bold" style={{ color: "var(--sp-text)" }}>Need help?</h3>
                        <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>
                            Contact the college support team for assistance with your student account.
                        </p>
                        <Link href="/contact" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold"
                            style={{ color: "var(--sp-primary)" }}>
                            Contact support <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );

    const content = (() => {
        switch (section) {
            case "overview":
                return renderOverview();
            case "courses":
                return renderCourses();
            case "attendance":
                return renderAttendance();
            case "timetable":
                return renderTimetable();
            case "assignments":
                return renderAssignments();
            case "results":
                return renderResults();
            case "fees":
                return renderFees();
            case "resources":
                return renderResources();
            case "announcements":
                return renderAnnouncements();
            case "profile":
                return renderProfile();
            case "settings":
                return renderSettings();
            default:
                return renderOverview();
        }
    })();

    return (
        <StudentShell
            title={page.title}
            description={page.subtitle}
        >
            <div className="min-h-full">
                <div className="mx-auto max-w-[1500px]">
                    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-xs font-semibold"
                                style={{ color: "var(--sp-muted)" }}>
                                <span>Student Portal</span>
                                <ChevronRight size={13} />
                                <span className="capitalize">{section}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl"
                                    style={{ background: "var(--sp-hover)", color: "var(--sp-primary)" }}>
                                    <PageIcon size={22} />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                        {page.title}
                                    </h1>
                                    <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>
                                        {page.subtitle}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 self-start rounded-xl border px-3 py-2 text-sm"
                            style={{ background: "var(--sp-card)", borderColor: "var(--sp-border)", color: "var(--sp-muted)" }}>
                            <CalendarDays size={16} />
                            {new Intl.DateTimeFormat("en-KE", {
                                weekday: "short",
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                            }).format(new Date())}
                        </div>
                    </div>

                    {content}
                </div>
            </div>

            {modal === "assignment" && selectedAssignment && (

                <Modal title={selectedAssignment.status === "pending" || selectedAssignment.status === "overdue"
                    ? "Submit assignment"
                    : "Assignment submission"}
                    onClose={() => {
                        setModal(null);
                        setSelectedAssignment(null);
                    }}>
                    <div className="mb-5 rounded-xl p-4"
                        style={{ background: "var(--sp-bg)" }}>
                        <h4 className="font-semibold" style={{ color: "var(--sp-text)" }}>
                            {selectedAssignment.title}
                        </h4>
                        <p className="mt-1 text-sm" style={{ color: "var(--sp-muted)" }}>
                            Due {formatDate(selectedAssignment.dueDate)}
                        </p>
                        {selectedAssignment.description && (
                            <p className="mt-3 text-sm leading-6" style={{ color: "var(--sp-muted)" }}>
                                {selectedAssignment.description}
                            </p>
                        )}
                    </div>
                    {selectedAssignment.status === "pending" || selectedAssignment.status === "overdue" ? (
                        <Formik
                            initialValues={{ submission: selectedAssignment.submission ?? "" }}
                            validationSchema={Yup.object({
                                submission: Yup.string().trim().required("Please enter your submission or a file reference."),
                            })}
                            onSubmit={handleAssignmentSubmit}>
                            {({ errors, touched, isSubmitting }) => (
                                <Form className="space-y-4">
                                    <label className="block text-sm font-semibold"
                                        style={{ color: "var(--sp-text)" }}>
                                        Submission details
                                    </label>
                                    <Field as="textarea" name="submission" rows={5}
                                        placeholder="Write your submission details or provide a file name/reference..."
                                        className="w-full rounded-xl border p-3 text-sm outline-none"
                                        style={{ background: "var(--sp-bg)", borderColor: "var(--sp-border)", color: "var(--sp-text)" }} />
                                    {errors.submission && touched.submission && (
                                        <p className="text-xs text-red-600">{errors.submission}</p>
                                    )}
                                    <p className="text-xs" style={{ color: "var(--sp-muted)" }}>
                                        File uploads are not connected in this local prototype. You can enter a local submission note here.
                                    </p>
                                    <div className="flex justify-end gap-3">
                                        <button type="button" onClick={() => setModal(null)}
                                            className="rounded-xl border px-4 py-2.5 text-sm font-semibold"
                                            style={{ borderColor: "var(--sp-border)", color: "var(--sp-text)" }}>
                                            Cancel
                                        </button>
                                        <button type="submit" disabled={isSubmitting}
                                            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                                            style={{ background: "var(--sp-primary)" }}>
                                            Submit assignment
                                        </button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    ) : (
                        <div>
                            <p className="text-sm" style={{ color: "var(--sp-muted)" }}>Your submitted work</p>
                            <p className="mt-2 whitespace-pre-wrap rounded-xl p-4 text-sm"
                                style={{ background: "var(--sp-bg)", color: "var(--sp-text)" }}>
                                {selectedAssignment.submission || "No submission details recorded."}
                            </p>
                            <div className="mt-5 flex justify-end">
                                <button type="button" onClick={() => setModal(null)}
                                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                                    style={{ background: "var(--sp-primary)" }}>
                                    Close
                                </button>
                            </div>
                        </div>
                    )}
                </Modal>
            )}

            {modal === "profile" && student && (
                <Modal title="Edit contact details" onClose={() => setModal(null)}>
                    <Formik
                        initialValues={{
                            phone: student.phone ?? "",
                            county: student.county ?? "",
                            emergencyContact: student.emergencyContact ?? "",
                        }}
                        validationSchema={Yup.object({
                            phone: Yup.string().required("Phone number is required."),
                            county: Yup.string().required("County is required."),
                            emergencyContact: Yup.string().required("Emergency contact is required."),
                        })}
                        onSubmit={saveProfile}>
                        {({ errors, touched }) => (
                            <Form className="space-y-4">
                                {[
                                    { name: "phone", label: "Phone number", placeholder: "+254..." },
                                    { name: "county", label: "County", placeholder: "Your county" },
                                    { name: "emergencyContact", label: "Emergency contact", placeholder: "Name and phone number" },
                                ].map((field) => (
                                    <div key={field.name}>
                                        <label className="mb-1.5 block text-sm font-semibold"
                                            style={{ color: "var(--sp-text)" }}>{field.label}</label>
                                        <Field name={field.name} placeholder={field.placeholder}
                                            className="w-full rounded-xl border px-3 py-3 text-sm outline-none"
                                            style={{ background: "var(--sp-bg)", borderColor: "var(--sp-border)", color: "var(--sp-text)" }} />
                                        {errors[field.name as keyof typeof errors] && touched[field.name as keyof typeof touched] && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {errors[field.name as keyof typeof errors]}
                                            </p>
                                        )}
                                    </div>
                                ))}
                                <div className="flex justify-end gap-3 pt-2">
                                    <button type="button" onClick={() => setModal(null)}
                                        className="rounded-xl border px-4 py-2.5 text-sm font-semibold"
                                        style={{ borderColor: "var(--sp-border)", color: "var(--sp-text)" }}>
                                        Cancel
                                    </button>
                                    <button type="submit"
                                        className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                                        style={{ background: "var(--sp-primary)" }}>
                                        Save changes
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Modal>
            )}
        </StudentShell>
    );
}
