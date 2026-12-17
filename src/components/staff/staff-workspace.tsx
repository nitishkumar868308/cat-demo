
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import {
    LayoutDashboard, BookOpen, Users, ClipboardCheck, FileText,
    CalendarDays, Megaphone, UserRound, Settings, Wallet,
    Menu, X, Search, Bell, LogOut, ChevronDown, ArrowUpRight,
    CheckCircle2, Clock3, GraduationCap, CircleDollarSign,
    Plus, Download, Sun, Moon, MoreHorizontal, CalendarCheck,
    TrendingUp, BookMarked, ShieldCheck, PanelLeftClose,
} from "lucide-react";

import ThemeToggle from "@/components/shared/theme-toggle";
import { getCurrentSession, logoutDemoUser } from "@/lib/auth/demo-auth";

type Section =
    | "overview"
    | "classes"
    | "students"
    | "attendance"
    | "assignments"
    | "timetable"
    | "announcements"
    | "finance"
    | "profile"
    | "settings";

type StaffRole = "lecturer" | "administrator" | "accountant" | "librarian" | "support";

type AttendanceRecord = {
    id: string;
    student: string;
    admission: string;
    course: string;
    date: string;
    status: "Present" | "Absent" | "Late";
};

type Assignment = {
    id: string;
    title: string;
    course: string;
    dueDate: string;
    submissions: number;
    totalStudents: number;
    status: "Active" | "Closed";
};

const STORAGE = {
    attendance: "cat_staff_workspace_attendance_v1",
    assignments: "cat_staff_workspace_assignments_v1",
    announcements: "cat_staff_workspace_announcements_v1",
};

const staffDirectory: Record<string, {
    name: string;
    employeeNumber: string;
    designation: string;
    department: string;
    role: StaffRole;
    email: string;
    phone: string;
}> = {
    "staff-001": {
        name: "James Mwangi",
        employeeNumber: "EMP-001",
        designation: "Academic Administrator",
        department: "Business Department",
        role: "administrator",
        email: "james.staff@cat.demo",
        phone: "+254 711 000 001",
    },
    "staff-002": {
        name: "Peter Omondi",
        employeeNumber: "EMP-002",
        designation: "ICT Lecturer",
        department: "ICT Department",
        role: "lecturer",
        email: "peter.staff@cat.demo",
        phone: "+254 711 000 002",
    },
    "staff-003": {
        name: "Mary Njeri",
        employeeNumber: "EMP-003",
        designation: "Accounting Lecturer",
        department: "Accounting Department",
        role: "lecturer",
        email: "mary.staff@cat.demo",
        phone: "+254 711 000 003",
    },
    "staff-004": {
        name: "Susan Atieno",
        employeeNumber: "EMP-004",
        designation: "Finance Officer",
        department: "Business Department",
        role: "accountant",
        email: "susan.staff@cat.demo",
        phone: "+254 711 000 004",
    },
};

const initialAttendance: AttendanceRecord[] = [
    { id: "att-1", student: "Brian Otieno", admission: "CAT/2026/001", course: "Diploma in ICT", date: "2026-12-17", status: "Present" },
    { id: "att-2", student: "Grace Wanjiku", admission: "CAT/2026/002", course: "Diploma in ICT", date: "2026-12-17", status: "Present" },
    { id: "att-3", student: "Kevin Mutua", admission: "CAT/2026/003", course: "Certificate in ICT", date: "2026-12-17", status: "Late" },
    { id: "att-4", student: "Faith Achieng", admission: "CAT/2026/004", course: "Diploma in ICT", date: "2026-12-17", status: "Absent" },
];

const initialAssignments: Assignment[] = [
    { id: "as-1", title: "Introduction to Programming", course: "Diploma in ICT", dueDate: "2026-12-22", submissions: 18, totalStudents: 24, status: "Active" },
    { id: "as-2", title: "Database Design Exercise", course: "Diploma in ICT", dueDate: "2026-12-26", submissions: 12, totalStudents: 24, status: "Active" },
    { id: "as-3", title: "Computer Fundamentals", course: "Certificate in ICT", dueDate: "2026-12-12", submissions: 20, totalStudents: 20, status: "Closed" },
];

const initialAnnouncements = [
    { id: "an-1", title: "End of semester assessment", message: "Please ensure all assessment records are updated before the semester deadline.", date: "17 Dec 2026" },
    { id: "an-2", title: "Academic staff meeting", message: "The academic team meeting will be held in the main conference room.", date: "15 Dec 2026" },
];

const navIcon: Record<Section, typeof LayoutDashboard> = {
    overview: LayoutDashboard,
    classes: BookOpen,
    students: Users,
    attendance: ClipboardCheck,
    assignments: FileText,
    timetable: CalendarDays,
    announcements: Megaphone,
    finance: Wallet,
    profile: UserRound,
    settings: Settings,
};

function readLocal<T,>(key: string, fallback: T): T {
    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function formatDate() {
    return new Intl.DateTimeFormat("en-KE", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Africa/Nairobi",
    }).format(new Date());
}

function initials(name: string) {
    return name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
}

export default function StaffWorkspace() {
    const router = useRouter();

    const [section, setSection] = useState<Section>("overview");
    const [mobileOpen, setMobileOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [search, setSearch] = useState("");
    const [attendance, setAttendance] = useState<AttendanceRecord[]>(initialAttendance);
    const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
    const [announcements, setAnnouncements] = useState(initialAnnouncements);
    const [loaded, setLoaded] = useState(false);
    const [showAssignmentForm, setShowAssignmentForm] = useState(false);
    const [assignmentTitle, setAssignmentTitle] = useState("");
    const [assignmentCourse, setAssignmentCourse] = useState("Diploma in ICT");
    const [assignmentDue, setAssignmentDue] = useState("2026-12-30");
    const [announcementTitle, setAnnouncementTitle] = useState("");
    const [announcementMessage, setAnnouncementMessage] = useState("");

    const [session, setSession] = useState<ReturnType<typeof getCurrentSession>>(null);

    useEffect(() => {
        const current = getCurrentSession();

        if (!current) {
            router.replace("/login");
            return;
        }

        if (current.role !== "staff") {
            router.replace(current.role === "admin" ? "/admin" : "/student");
            return;
        }

        setSession(current);
        setAttendance(readLocal(STORAGE.attendance, initialAttendance));
        setAssignments(readLocal(STORAGE.assignments, initialAssignments));
        setAnnouncements(readLocal(STORAGE.announcements, initialAnnouncements));
        setLoaded(true);
    }, [router]);

    useEffect(() => {
        if (!loaded) return;
        localStorage.setItem(STORAGE.attendance, JSON.stringify(attendance));
    }, [attendance, loaded]);

    useEffect(() => {
        if (!loaded) return;
        localStorage.setItem(STORAGE.assignments, JSON.stringify(assignments));
    }, [assignments, loaded]);

    useEffect(() => {
        if (!loaded) return;
        localStorage.setItem(STORAGE.announcements, JSON.stringify(announcements));
    }, [announcements, loaded]);

    const staff = staffDirectory[session?.linkedRecordId ?? ""] ?? {
        name: session?.name ?? "Staff Member",
        employeeNumber: "CAT-STAFF",
        designation: "College Staff",
        department: "Academic Department",
        role: "lecturer" as StaffRole,
        email: session?.email ?? "",
        phone: "Not provided",
    };

    const isAccountant = staff.role === "accountant";
    const isAdministrator = staff.role === "administrator";

    const navigation: { title: string; items: Section[] }[] = [
        {
            title: "WORKSPACE",
            items: [
                "overview",
                ...(isAccountant ? ["finance" as Section] : ["classes", "students", "attendance", "assignments", "timetable"] as Section[]),
                "announcements",
            ],
        },
        { title: "PERSONAL", items: ["profile", "settings"] },
    ];

    const sectionTitles: Record<Section, string> = {
        overview: "Overview",
        classes: "My Classes",
        students: "My Students",
        attendance: "Attendance",
        assignments: "Assignments",
        timetable: "Timetable",
        announcements: "Announcements",
        finance: "Finance Overview",
        profile: "My Profile",
        settings: "Settings",
    };

    const presentCount = attendance.filter((item) => item.status === "Present").length;
    const absentCount = attendance.filter((item) => item.status === "Absent").length;

    const filteredAttendance = useMemo(
        () => attendance.filter((item) =>
            `${item.student} ${item.admission} ${item.course}`.toLowerCase().includes(search.toLowerCase()),
        ),
        [attendance, search],
    );

    const handleLogout = () => {
        logoutDemoUser();
        toast.success("You have been signed out.");
        router.replace("/");
    };

    const changeAttendance = (id: string, status: AttendanceRecord["status"]) => {
        setAttendance((current) =>
            current.map((record) => record.id === id ? { ...record, status } : record),
        );
        toast.success("Attendance updated.");
    };

    const addAssignment = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!assignmentTitle.trim() || !assignmentDue) {
            toast.error("Please complete all assignment details.");
            return;
        }

        setAssignments((current) => [
            {
                id: `as-${Date.now()}`,
                title: assignmentTitle.trim(),
                course: assignmentCourse,
                dueDate: assignmentDue,
                submissions: 0,
                totalStudents: 24,
                status: "Active",
            },
            ...current,
        ]);

        setAssignmentTitle("");
        setShowAssignmentForm(false);
        toast.success("Assignment created successfully.");
    };

    const addAnnouncement = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!announcementTitle.trim() || !announcementMessage.trim()) {
            toast.error("Enter announcement title and message.");
            return;
        }

        setAnnouncements((current) => [
            {
                id: `an-${Date.now()}`,
                title: announcementTitle.trim(),
                message: announcementMessage.trim(),
                date: new Intl.DateTimeFormat("en-KE", { day: "numeric", month: "short", year: "numeric" }).format(new Date()),
            },
            ...current,
        ]);

        setAnnouncementTitle("");
        setAnnouncementMessage("");
        toast.success("Announcement added to the demo portal.");
    };

    const selectSection = (value: Section) => {
        setSection(value);
        setMobileOpen(false);
        setSearch("");
    };

    if (!loaded || !session) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <div className="flex items-center gap-3 text-sm text-muted">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-700 border-t-transparent" />
                    Preparing your workspace...
                </div>
            </div>
        );
    }

    return (
        <div className="staff-admin-portal min-h-screen">
            <div className="flex min-h-screen">
                {mobileOpen && (
                    <button
                        type="button"
                        aria-label="Close navigation"
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    />
                )}

                <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#e1e9e2] bg-white transition-all duration-300 dark:border-white/10 dark:bg-[#18231d] lg:static lg:z-auto ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} ${sidebarCollapsed ? "lg:w-[86px]" : "lg:w-[270px]"}`}>
                    <div className="flex h-[82px] items-center gap-3 border-b border-[#e8eee8] px-5 dark:border-white/10">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#176b4b] text-white shadow-lg shadow-emerald-900/15">
                            <GraduationCap size={24} />
                        </div>
                        {!sidebarCollapsed && (
                            <div className="min-w-0">
                                <p className="truncate text-sm font-black tracking-tight">CAT COLLEGE</p>
                                <p className="mt-0.5 text-[10px] font-bold tracking-[0.2em] text-[#718177]">STAFF WORKSPACE</p>
                            </div>
                        )}
                        <button type="button" onClick={() => setMobileOpen(false)} className="ml-auto rounded-lg p-2 text-muted hover:bg-background lg:hidden">
                            <X size={19} />
                        </button>
                    </div>

                    <div className="mx-4 mt-5 rounded-2xl border border-[#dce9df] bg-[#f1f7f2] p-3 dark:border-[#315642] dark:bg-[#20362a]">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#176b4b] text-xs font-black text-white">
                                {initials(staff.name)}
                            </div>
                            {!sidebarCollapsed && (
                                <div className="min-w-0">
                                    <p className="truncate text-xs font-bold">{staff.name}</p>
                                    <p className="mt-1 truncate text-[10px] text-[#698071] dark:text-[#b4c9bb]">{staff.designation}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
                        {navigation.map((group) => (
                            <div key={group.title}>
                                {!sidebarCollapsed && (
                                    <p className="mb-3 px-3 text-[9px] font-extrabold tracking-[0.2em] text-[#8a998f]">{group.title}</p>
                                )}
                                <div className="space-y-1">
                                    {group.items.map((item) => {
                                        const Icon = navIcon[item];
                                        const active = section === item;

                                        return (
                                            <button
                                                key={item}
                                                type="button"
                                                title={sectionTitles[item]}
                                                onClick={() => selectSection(item)}
                                                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-semibold transition-all ${active ? "bg-[#176b4b] text-white shadow-lg shadow-emerald-900/15" : "text-[#68786e] hover:bg-[#eff5f0] hover:text-[#176b4b] dark:text-[#b4c2b8] dark:hover:bg-white/5 dark:hover:text-[#9ed5b3]"}`}
                                            >
                                                <Icon size={18} className="shrink-0" />
                                                {!sidebarCollapsed && <span className="flex-1">{sectionTitles[item]}</span>}
                                                {active && !sidebarCollapsed && <span className="h-1.5 w-1.5 rounded-full bg-[#d8f2df]" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </nav>

                    <div className="border-t border-[#e8eee8] p-4 dark:border-white/10">
                        <a href="/" className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-[#718177] transition hover:bg-[#eff5f0] hover:text-[#176b4b] dark:hover:bg-white/5">
                            <ArrowUpRight size={17} />
                            {!sidebarCollapsed && "Visit Public Website"}
                        </a>
                        <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold text-red-600 transition hover:bg-red-50 dark:hover:bg-red-500/10">
                            <LogOut size={17} />
                            {!sidebarCollapsed && "Sign Out"}
                        </button>
                    </div>
                </aside>

                <main className="min-w-0 flex-1">
                    <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/90 px-4 text-[var(--foreground)] backdrop-blur-xl sm:px-7 lg:px-9">
                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setMobileOpen(true)}
                                className="rounded-xl border border-[var(--border)] p-2.5 transition hover:bg-[var(--surface-card)] lg:hidden"
                            >
                                <Menu size={19} />
                            </button>

                            <button
                                type="button"
                                onClick={() => setSidebarCollapsed((value) => !value)}
                                className="hidden rounded-xl border border-[var(--border)] p-2.5 text-[var(--muted)] transition hover:bg-[var(--surface-card)] lg:block"
                            >
                                <PanelLeftClose size={18} />
                            </button>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-extrabold text-[var(--foreground)] sm:text-base">
                                    {sectionTitles[section]}
                                </p>
                                <p className="mt-1 hidden text-[10px] text-[var(--muted)] sm:block">
                                    Staff Portal / {sectionTitles[section]}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-4">
                            <div className="hidden text-right sm:block">
                                <p className="text-[10px] font-bold text-[var(--foreground)]">
                                    {formatDate()}
                                </p>
                                <p className="mt-1 text-[9px] text-[var(--muted)]">
                                    Africa / Nairobi
                                </p>
                            </div>

                            <ThemeToggle />

                            <div className="hidden h-9 w-px bg-[var(--border)] sm:block" />

                            <button
                                type="button"
                                onClick={() => selectSection("announcements")}
                                className="relative rounded-xl border border-[var(--border)] p-2.5 text-[var(--muted)] transition hover:bg-[var(--surface-card)] hover:text-[var(--foreground)]"
                            >
                                <Bell size={18} />
                                {announcements.length > 0 && (
                                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#d69b44] ring-2 ring-[var(--surface)]" />
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => selectSection("profile")}
                                className="flex items-center gap-2 rounded-xl p-1.5 text-[var(--foreground)] transition hover:bg-[var(--surface-card)]"
                            >
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-[11px] font-black text-white">
                                    {initials(staff.name)}
                                </span>
                                <span className="hidden max-w-[110px] truncate text-xs font-bold sm:block">
                                    {staff.name}
                                </span>
                                <ChevronDown size={14} className="hidden text-[var(--muted)] sm:block" />
                            </button>
                        </div>
                    </header>

                    <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={section}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.22 }}
                            >
                                {section === "overview" && (
                                    <Overview
                                        staff={staff}
                                        attendance={attendance}
                                        assignments={assignments}
                                        announcements={announcements}
                                        presentCount={presentCount}
                                        absentCount={absentCount}
                                        onNavigate={selectSection}
                                    />
                                )}

                                {section === "classes" && <Classes staff={staff} />}
                                {section === "students" && <Students search={search} setSearch={setSearch} />}
                                {section === "attendance" && (
                                    <Attendance
                                        records={filteredAttendance}
                                        onChange={changeAttendance}
                                        search={search}
                                        setSearch={setSearch}
                                    />
                                )}
                                {section === "assignments" && (
                                    <Assignments
                                        assignments={assignments}
                                        onAdd={() => setShowAssignmentForm(true)}
                                    />
                                )}
                                {section === "timetable" && <Timetable />}
                                {section === "announcements" && (
                                    <Announcements
                                        items={announcements}
                                        title={announcementTitle}
                                        message={announcementMessage}
                                        setTitle={setAnnouncementTitle}
                                        setMessage={setAnnouncementMessage}
                                        onSubmit={addAnnouncement}
                                    />
                                )}
                                {section === "finance" && <Finance />}
                                {section === "profile" && <Profile staff={staff} />}
                                {section === "settings" && <SettingsPanel onLogout={handleLogout} />}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>
            </div>

            {showAssignmentForm && (
                <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-lg rounded-3xl border border-border bg-white p-6 shadow-2xl dark:bg-[#18231d] sm:p-8">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-lg font-extrabold">Create assignment</p>
                                <p className="mt-1 text-xs text-muted">Add a new task for your students.</p>
                            </div>
                            <button type="button" onClick={() => setShowAssignmentForm(false)} className="rounded-xl p-2 text-muted hover:bg-background"><X size={19} /></button>
                        </div>
                        <form onSubmit={addAssignment} className="mt-6 space-y-4">
                            <label className="block text-xs font-bold">Assignment title
                                <input value={assignmentTitle} onChange={(event) => setAssignmentTitle(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-[#26845a] focus:ring-4 focus:ring-emerald-500/10" placeholder="e.g. Web development project" />
                            </label>
                            <label className="block text-xs font-bold">Course
                                <select value={assignmentCourse} onChange={(event) => setAssignmentCourse(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-[#26845a]">
                                    <option>Diploma in ICT</option>
                                    <option>Certificate in ICT</option>
                                    <option>Business Management</option>
                                    <option>Accounting</option>
                                </select>
                            </label>
                            <label className="block text-xs font-bold">Due date
                                <input type="date" value={assignmentDue} onChange={(event) => setAssignmentDue(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-[#26845a]" />
                            </label>
                            <div className="flex justify-end gap-3 pt-3">
                                <button type="button" onClick={() => setShowAssignmentForm(false)} className="rounded-xl border border-border px-5 py-3 text-xs font-bold">Cancel</button>
                                <button type="submit" className="rounded-xl bg-[#176b4b] px-5 py-3 text-xs font-bold text-white hover:bg-[#12573c]">Create assignment</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

type StaffInfo = {
    name: string;
    employeeNumber: string;
    designation: string;
    department: string;
    role: StaffRole;
    email: string;
    phone: string;
};

function PageHeading({ eyebrow, title, description, action }: {
    eyebrow: string;
    title: string;
    description: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#248257]">{eyebrow}</p>
                <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{title}</h1>
                <p className="mt-2 max-w-2xl text-xs leading-6 text-muted sm:text-sm">{description}</p>
            </div>
            {action}
        </div>
    );
}

function StatCard({ title, value, detail, icon: Icon, trend }: {
    title: string;
    value: string;
    detail: string;
    icon: typeof Users;
    trend?: string;
}) {
    return (
        <div className="rounded-2xl border border-[#e3ebe4] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-950/5 dark:border-white/10 dark:bg-[#18231d] sm:p-6">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold text-muted">{title}</p>
                    <p className="mt-3 text-3xl font-black tracking-tight">{value}</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf5ed] text-[#176b4b] dark:bg-[#244432] dark:text-[#a7d9b7]">
                    <Icon size={21} />
                </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
                <p className="text-[10px] text-muted">{detail}</p>
                {trend && <span className="rounded-full bg-[#edf7ef] px-2 py-1 text-[9px] font-bold text-[#24764c] dark:bg-[#244432] dark:text-[#a7d9b7]">{trend}</span>}
            </div>
        </div>
    );
}

function Overview({ staff, attendance, assignments, announcements, presentCount, absentCount, onNavigate }: {
    staff: StaffInfo;
    attendance: AttendanceRecord[];
    assignments: Assignment[];
    announcements: typeof initialAnnouncements;
    presentCount: number;
    absentCount: number;
    onNavigate: (section: Section) => void;
}) {
    const accountant = staff.role === "accountant";

    return (
        <>
            <div className="relative mb-7 overflow-hidden rounded-[28px] bg-[#174e38] p-6 text-white sm:p-9">
                <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-4 -top-14 h-52 w-52 rounded-full border border-white/10" />
                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold text-white/90">
                        <ShieldCheck size={13} /> STAFF WORKSPACE
                    </div>
                    <h1 className="mt-5 text-2xl font-black leading-tight sm:text-4xl">
                        Good day, {staff.name.split(" ")[0]}.
                        <span className="mt-1 block text-[#c6e4a7]">Welcome to your workspace.</span>
                    </h1>
                    <p className="mt-3 max-w-lg text-xs leading-6 text-white/70 sm:text-sm">
                        {staff.designation} · {staff.department}. Keep your academic work and daily responsibilities organised.
                    </p>
                    <button type="button" onClick={() => onNavigate(accountant ? "finance" : "attendance")} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d9edc4] px-5 py-3 text-xs font-extrabold text-[#174e38] transition hover:bg-white">
                        {accountant ? "View finance records" : "Manage attendance"} <ArrowUpRight size={16} />
                    </button>
                </div>
                <div className="absolute bottom-0 right-8 hidden h-48 w-48 items-center justify-center rounded-t-full border border-white/10 bg-white/5 md:flex">
                    <GraduationCap size={86} className="text-white/20" />
                </div>
            </div>

            <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {accountant ? (
                    <>
                        <StatCard title="Fee records" value="128" detail="Demo records" icon={Wallet} />
                        <StatCard title="Pending review" value="18" detail="Awaiting reconciliation" icon={Clock3} />
                        <StatCard title="Payments logged" value="96" detail="Current demo period" icon={CheckCircle2} />
                        <StatCard title="Collection overview" value="KES 2.4M" detail="Illustrative demo figure" icon={CircleDollarSign} />
                    </>
                ) : (
                    <>
                        <StatCard title="My students" value="48" detail="Across assigned demo classes" icon={Users} trend="+4 this intake" />
                        <StatCard title="Attendance today" value={`${presentCount}/${attendance.length}`} detail={`${absentCount} absent in demo register`} icon={CalendarCheck} />
                        <StatCard title="Active assignments" value={String(assignments.filter((item) => item.status === "Active").length)} detail="Assignments requiring attention" icon={FileText} />
                        <StatCard title="My courses" value="3" detail="Illustrative teaching allocation" icon={BookOpen} />
                    </>
                )}
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.35fr_0.85fr]">
                <div className="rounded-2xl border border-[#e3ebe4] bg-white p-5 dark:border-white/10 dark:bg-[#18231d] sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-extrabold">Quick access</h2>
                            <p className="mt-1 text-[10px] text-muted">Jump to your daily tasks</p>
                        </div>
                        <MoreHorizontal size={19} className="text-muted" />
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {(accountant
                            ? [{ label: "Finance", icon: Wallet, key: "finance" as Section }, { label: "Announcements", icon: Megaphone, key: "announcements" as Section }, { label: "My Profile", icon: UserRound, key: "profile" as Section }, { label: "Settings", icon: Settings, key: "settings" as Section }]
                            : [{ label: "Attendance", icon: ClipboardCheck, key: "attendance" as Section }, { label: "Assignments", icon: FileText, key: "assignments" as Section }, { label: "My Students", icon: Users, key: "students" as Section }, { label: "Timetable", icon: CalendarDays, key: "timetable" as Section }]
                        ).map((item) => (
                            <button key={item.key} type="button" onClick={() => onNavigate(item.key)} className="rounded-2xl border border-[#e7eee8] bg-[#f8faf7] p-4 text-left transition hover:border-[#a9cbb2] hover:bg-[#eff7f0] dark:border-white/10 dark:bg-[#202e25] dark:hover:bg-[#263d2d]">
                                <item.icon size={20} className="text-[#258257]" />
                                <p className="mt-4 text-[11px] font-bold">{item.label}</p>
                                <ArrowUpRight size={14} className="mt-2 text-muted" />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-[#e3ebe4] bg-white p-5 dark:border-white/10 dark:bg-[#18231d] sm:p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-extrabold">Latest announcements</h2>
                        <button type="button" onClick={() => onNavigate("announcements")} className="text-[10px] font-bold text-[#258257]">View all</button>
                    </div>
                    <div className="mt-4 space-y-4">
                        {announcements.slice(0, 3).map((item) => (
                            <div key={item.id} className="flex gap-3 border-b border-border pb-4 last:border-0 last:pb-0">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf5ee] text-[#258257] dark:bg-[#244432]"><Megaphone size={16} /></div>
                                <div className="min-w-0">
                                    <p className="truncate text-xs font-bold">{item.title}</p>
                                    <p className="mt-1 line-clamp-2 text-[10px] leading-5 text-muted">{item.message}</p>
                                    <p className="mt-1 text-[9px] text-muted">{item.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

function Classes({ staff }: { staff: StaffInfo }) {
    const courses = [
        { code: "ICT-201", name: "Diploma in ICT", level: "Diploma", students: 24, schedule: "Mon · 09:00 AM", room: "ICT Lab 01" },
        { code: "ICT-101", name: "Certificate in ICT", level: "Certificate", students: 14, schedule: "Tue · 11:00 AM", room: "Room 204" },
        { code: "ICT-305", name: "Web Development", level: "Diploma", students: 10, schedule: "Thu · 02:00 PM", room: "ICT Lab 02" },
    ];

    return (
        <>
            <PageHeading eyebrow="ACADEMIC WORKSPACE" title="My Classes" description="Review your teaching allocation, course details and class schedules." />
            <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#dce9df] bg-[#eff7f0] p-4 dark:border-[#315642] dark:bg-[#20362a]">
                <BookMarked size={18} className="text-[#258257]" />
                <p className="text-xs font-semibold">Showing illustrative teaching allocation for {staff.name}.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {courses.map((course) => (
                    <div key={course.code} className="rounded-2xl border border-border bg-white p-5 dark:bg-[#18231d]">
                        <div className="flex items-start justify-between">
                            <span className="rounded-lg bg-[#edf5ee] px-3 py-1.5 text-[10px] font-extrabold text-[#24764c] dark:bg-[#244432] dark:text-[#b9e3c5]">{course.code}</span>
                            <span className="rounded-full bg-[#f4f2e9] px-3 py-1 text-[9px] font-bold text-[#867344] dark:bg-[#3b3524] dark:text-[#e4d4a3]">{course.level}</span>
                        </div>
                        <h3 className="mt-5 text-base font-extrabold">{course.name}</h3>
                        <div className="mt-5 space-y-3 text-xs text-muted">
                            <p className="flex items-center gap-2"><Users size={15} /> {course.students} demo students</p>
                            <p className="flex items-center gap-2"><CalendarDays size={15} /> {course.schedule}</p>
                            <p className="flex items-center gap-2"><BookOpen size={15} /> {course.room}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

function Students({ search, setSearch }: { search: string; setSearch: (value: string) => void }) {
    const students = [
        { name: "Brian Otieno", admission: "CAT/2026/001", course: "Diploma in ICT", email: "brian.student@cat.demo", status: "Active" },
        { name: "Grace Wanjiku", admission: "CAT/2026/002", course: "Diploma in ICT", email: "grace.student@cat.demo", status: "Active" },
        { name: "Kevin Mutua", admission: "CAT/2026/003", course: "Certificate in ICT", email: "kevin.student@cat.demo", status: "Active" },
        { name: "Faith Achieng", admission: "CAT/2026/004", course: "Diploma in ICT", email: "faith.student@cat.demo", status: "Active" },
    ];
    const filtered = students.filter((student) => `${student.name} ${student.admission} ${student.course}`.toLowerCase().includes(search.toLowerCase()));

    return (
        <>
            <PageHeading eyebrow="ACADEMIC RECORDS" title="My Students" description="Browse the illustrative student list associated with your teaching workspace." />
            <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative max-w-md flex-1">
                    <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                    <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." className="h-12 w-full rounded-xl border border-border bg-white pl-11 pr-4 text-xs outline-none focus:border-[#26845a] dark:bg-[#18231d]" />
                </div>
                <span className="flex items-center rounded-xl border border-border px-4 text-xs font-semibold text-muted">{filtered.length} records</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#18231d]">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px] text-left text-xs">
                        <thead className="bg-[#f4f7f3] text-[10px] uppercase tracking-wider text-muted dark:bg-[#202e25]">
                            <tr>{["Student", "Admission No.", "Course", "Email", "Status"].map((label) => <th key={label} className="px-5 py-4 font-extrabold">{label}</th>)}</tr>
                        </thead>
                        <tbody>
                            {filtered.map((student) => (
                                <tr key={student.admission} className="border-t border-border">
                                    <td className="px-5 py-4 font-bold">{student.name}</td>
                                    <td className="px-5 py-4 text-muted">{student.admission}</td>
                                    <td className="px-5 py-4">{student.course}</td>
                                    <td className="px-5 py-4 text-muted">{student.email}</td>
                                    <td className="px-5 py-4"><span className="rounded-full bg-[#edf7ef] px-3 py-1.5 text-[9px] font-bold text-[#24764c] dark:bg-[#244432] dark:text-[#b9e3c5]">{student.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && <p className="p-8 text-center text-xs text-muted">No students match your search.</p>}
            </div>
        </>
    );
}

function Attendance({ records, onChange, search, setSearch }: {
    records: AttendanceRecord[];
    onChange: (id: string, status: AttendanceRecord["status"]) => void;
    search: string;
    setSearch: (value: string) => void;
}) {
    const counts = {
        Present: records.filter((item) => item.status === "Present").length,
        Absent: records.filter((item) => item.status === "Absent").length,
        Late: records.filter((item) => item.status === "Late").length,
    };

    return (
        <>
            <PageHeading eyebrow="CLASS REGISTER" title="Attendance Management" description="Mark and update the daily attendance register. Changes are saved in this browser's demo storage." />
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <StatCard title="Present" value={String(counts.Present)} detail="Marked present" icon={CheckCircle2} />
                <StatCard title="Absent" value={String(counts.Absent)} detail="Marked absent" icon={Users} />
                <StatCard title="Late" value={String(counts.Late)} detail="Arrived late" icon={Clock3} />
            </div>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-sm flex-1">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                    <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search register..." className="h-11 w-full rounded-xl border border-border bg-white pl-10 pr-4 text-xs outline-none dark:bg-[#18231d]" />
                </div>
                <span className="text-[10px] font-semibold text-muted">{new Intl.DateTimeFormat("en-KE", { dateStyle: "long" }).format(new Date())}</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#18231d]">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-xs">
                        <thead className="bg-[#f4f7f3] text-[10px] uppercase tracking-wider text-muted dark:bg-[#202e25]">
                            <tr>{["Student", "Admission No.", "Course", "Attendance status", "Update status"].map((label) => <th key={label} className="px-5 py-4 font-extrabold">{label}</th>)}</tr>
                        </thead>
                        <tbody>
                            {records.map((record) => (
                                <tr key={record.id} className="border-t border-border">
                                    <td className="px-5 py-4 font-bold">{record.student}</td>
                                    <td className="px-5 py-4 text-muted">{record.admission}</td>
                                    <td className="px-5 py-4">{record.course}</td>
                                    <td className="px-5 py-4"><StatusBadge status={record.status} /></td>
                                    <td className="px-5 py-4">
                                        <select value={record.status} onChange={(event) => onChange(record.id, event.target.value as AttendanceRecord["status"])} className="h-9 rounded-lg border border-border bg-white px-2 text-[10px] font-bold outline-none focus:border-[#26845a] dark:bg-[#202e25]">
                                            <option>Present</option><option>Absent</option><option>Late</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {records.length === 0 && <p className="p-8 text-center text-xs text-muted">No attendance records found.</p>}
            </div>
        </>
    );
}

function StatusBadge({ status }: { status: string }) {
    const style = status === "Present" || status === "Active"
        ? "bg-[#edf7ef] text-[#24764c] dark:bg-[#244432] dark:text-[#b9e3c5]"
        : status === "Absent" || status === "Closed"
            ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300"
            : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300";
    return <span className={`inline-flex rounded-full px-3 py-1.5 text-[9px] font-extrabold ${style}`}>{status}</span>;
}

function Assignments({ assignments, onAdd }: { assignments: Assignment[]; onAdd: () => void }) {
    return (
        <>
            <PageHeading
                eyebrow="TEACHING & ASSESSMENT"
                title="Assignments"
                description="Create assignments and review student submission progress."
                action={<button type="button" onClick={onAdd} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176b4b] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#12573c]"><Plus size={16} /> Create assignment</button>}
            />
            <div className="grid gap-4 lg:grid-cols-2">
                {assignments.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-border bg-white p-5 dark:bg-[#18231d] sm:p-6">
                        <div className="flex items-center justify-between gap-3">
                            <span className="rounded-lg bg-[#edf5ee] px-3 py-1.5 text-[9px] font-extrabold text-[#24764c] dark:bg-[#244432] dark:text-[#b9e3c5]">{item.course}</span>
                            <StatusBadge status={item.status} />
                        </div>
                        <h3 className="mt-5 text-base font-extrabold">{item.title}</h3>
                        <div className="mt-4 flex items-center justify-between text-[10px] text-muted">
                            <span className="flex items-center gap-1.5"><CalendarDays size={14} /> Due {item.dueDate}</span>
                            <span>{item.submissions}/{item.totalStudents} submissions</span>
                        </div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eaf0eb] dark:bg-white/10">
                            <div className="h-full rounded-full bg-[#26845a]" style={{ width: `${Math.min(100, item.totalStudents ? item.submissions / item.totalStudents * 100 : 0)}%` }} />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

function Timetable() {
    const slots = [
        { day: "Monday", time: "09:00 – 11:00", course: "Diploma in ICT", room: "ICT Lab 01", type: "Lecture" },
        { day: "Tuesday", time: "11:00 – 01:00", course: "Certificate in ICT", room: "Room 204", type: "Practical" },
        { day: "Wednesday", time: "10:00 – 12:00", course: "Web Development", room: "ICT Lab 02", type: "Lecture" },
        { day: "Thursday", time: "02:00 – 04:00", course: "Diploma in ICT", room: "ICT Lab 01", type: "Workshop" },
        { day: "Friday", time: "09:00 – 11:00", course: "Consultation hours", room: "Staff Room", type: "Office hours" },
    ];

    return (
        <>
            <PageHeading eyebrow="WEEKLY SCHEDULE" title="My Timetable" description="Your illustrative weekly teaching and consultation schedule." />
            <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#dce9df] bg-[#eff7f0] p-4 dark:border-[#315642] dark:bg-[#20362a]">
                <CalendarDays size={20} className="text-[#258257]" />
                <div><p className="text-xs font-extrabold">Weekly teaching plan</p><p className="mt-1 text-[10px] text-muted">Demo schedule · Africa/Nairobi timezone</p></div>
            </div>
            <div className="space-y-3">
                {slots.map((slot, index) => (
                    <div key={slot.day} className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 dark:bg-[#18231d] sm:flex-row sm:items-center sm:p-5">
                        <div className="flex w-full items-center gap-3 sm:w-36">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf5ee] text-[#258257] dark:bg-[#244432]"><CalendarDays size={18} /></div>
                            <p className="text-xs font-extrabold">{slot.day}</p>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-extrabold">{slot.course}</p>
                            <p className="mt-1 text-[10px] text-muted">{slot.room} · {slot.type}</p>
                        </div>
                        <span className="rounded-xl bg-[#f1f6f1] px-4 py-2 text-[10px] font-extrabold text-[#24764c] dark:bg-[#244432] dark:text-[#b9e3c5]">{slot.time}</span>
                    </div>
                ))}
            </div>
        </>
    );
}

function Announcements({ items, title, message, setTitle, setMessage, onSubmit }: {
    items: typeof initialAnnouncements;
    title: string;
    message: string;
    setTitle: (value: string) => void;
    setMessage: (value: string) => void;
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
    return (
        <>
            <PageHeading eyebrow="CAMPUS UPDATES" title="Announcements" description="Read college updates and publish a local demo announcement." />
            <div className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
                <div className="space-y-3">
                    {items.map((item) => (
                        <article key={item.id} className="rounded-2xl border border-border bg-white p-5 dark:bg-[#18231d]">
                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf5ee] text-[#258257] dark:bg-[#244432]"><Megaphone size={18} /></div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm font-extrabold">{item.title}</h3>
                                    <p className="mt-1 text-[10px] text-muted">{item.date}</p>
                                    <p className="mt-4 text-xs leading-6 text-muted">{item.message}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
                <form onSubmit={onSubmit} className="h-fit rounded-2xl border border-border bg-white p-5 dark:bg-[#18231d]">
                    <h2 className="text-sm font-extrabold">New announcement</h2>
                    <p className="mt-1 text-[10px] text-muted">This demo announcement is stored locally in this browser.</p>
                    <label className="mt-5 block text-xs font-bold">Title
                        <input value={title} onChange={(event) => setTitle(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 text-xs outline-none focus:border-[#26845a]" placeholder="Announcement title" />
                    </label>
                    <label className="mt-4 block text-xs font-bold">Message
                        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} className="mt-2 w-full resize-y rounded-xl border border-border bg-background p-3 text-xs outline-none focus:border-[#26845a]" placeholder="Write your announcement..." />
                    </label>
                    <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#176b4b] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#12573c]"><Plus size={15} /> Publish announcement</button>
                </form>
            </div>
        </>
    );
}

function Finance() {
    const records = [
        { id: "PAY-2026-001", student: "Brian Otieno", type: "Tuition fee", amount: "KES 18,000", status: "Paid" },
        { id: "PAY-2026-002", student: "Grace Wanjiku", type: "Registration", amount: "KES 5,000", status: "Pending" },
        { id: "PAY-2026-003", student: "Kevin Mutua", type: "Tuition fee", amount: "KES 12,500", status: "Paid" },
        { id: "PAY-2026-004", student: "Faith Achieng", type: "Examination", amount: "KES 3,500", status: "Pending" },
    ];
    return (
        <>
            <PageHeading eyebrow="FINANCE WORKSPACE" title="Finance Overview" description="Review illustrative student fee and payment records. Figures are sample demo data, not actual college accounts." />
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <StatCard title="Sample collections" value="KES 2.4M" detail="Illustrative only" icon={CircleDollarSign} />
                <StatCard title="Pending records" value="18" detail="Awaiting review" icon={Clock3} />
                <StatCard title="Paid records" value="96" detail="Demo entries" icon={CheckCircle2} />
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#18231d]">
                <div className="border-b border-border p-5"><h2 className="text-sm font-extrabold">Recent payment records</h2></div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left text-xs">
                        <thead className="bg-[#f4f7f3] text-[10px] uppercase tracking-wider text-muted dark:bg-[#202e25]">
                            <tr>{["Reference", "Student", "Fee type", "Amount", "Status"].map((label) => <th key={label} className="px-5 py-4">{label}</th>)}</tr>
                        </thead>
                        <tbody>
                            {records.map((item) => <tr key={item.id} className="border-t border-border"><td className="px-5 py-4 font-bold">{item.id}</td><td className="px-5 py-4">{item.student}</td><td className="px-5 py-4 text-muted">{item.type}</td><td className="px-5 py-4 font-bold">{item.amount}</td><td className="px-5 py-4"><StatusBadge status={item.status === "Paid" ? "Present" : "Late"} /></td></tr>)}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

function Profile({ staff }: { staff: StaffInfo }) {
    return (
        <>
            <PageHeading eyebrow="PERSONAL INFORMATION" title="My Profile" description="Review your staff identity and contact information." />
            <div className="overflow-hidden rounded-3xl border border-border bg-white dark:bg-[#18231d]">
                <div className="h-36 bg-gradient-to-r from-[#174e38] via-[#27734e] to-[#82a86b]" />
                <div className="px-6 pb-7 sm:px-9">
                    <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end">
                        <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-[#176b4b] text-2xl font-black text-white shadow-xl dark:border-[#18231d]">{initials(staff.name)}</div>
                        <div className="pb-1"><h2 className="text-xl font-black">{staff.name}</h2><p className="mt-1 text-xs text-muted">{staff.designation}</p></div>
                        <span className="mb-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#edf7ef] px-3 py-1.5 text-[9px] font-extrabold text-[#24764c] dark:bg-[#244432] dark:text-[#b9e3c5]"><CheckCircle2 size={12} /> Demo staff profile</span>
                    </div>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {[
                            ["Employee number", staff.employeeNumber],
                            ["Department", staff.department],
                            ["Email address", staff.email],
                            ["Phone number", staff.phone],
                            ["Designation", staff.designation],
                            ["Employment status", "Active (demo)"],
                        ].map(([label, value]) => (
                            <div key={label} className="rounded-xl border border-border bg-background p-4">
                                <p className="text-[10px] font-semibold text-muted">{label}</p>
                                <p className="mt-2 text-xs font-bold">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

function SettingsPanel({ onLogout }: { onLogout: () => void }) {
    const [compact, setCompact] = useState(false);
    const [notifications, setNotifications] = useState(true);

    return (
        <>
            <PageHeading eyebrow="WORKSPACE PREFERENCES" title="Settings" description="Manage your local portal preferences." />
            <div className="max-w-3xl divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#18231d]">
                <div className="flex items-center justify-between gap-4 p-5">
                    <div><p className="text-xs font-extrabold">Workspace density</p><p className="mt-1 text-[10px] text-muted">Compact layout preference (demo control).</p></div>
                    <button type="button" onClick={() => setCompact((value) => !value)} className={`relative h-7 w-12 rounded-full transition ${compact ? "bg-[#176b4b]" : "bg-[#cbd5ce]"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${compact ? "left-6" : "left-1"}`} /></button>
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                    <div><p className="text-xs font-extrabold">Portal notifications</p><p className="mt-1 text-[10px] text-muted">Show in-app announcement indicators.</p></div>
                    <button type="button" onClick={() => setNotifications((value) => !value)} className={`relative h-7 w-12 rounded-full transition ${notifications ? "bg-[#176b4b]" : "bg-[#cbd5ce]"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${notifications ? "left-6" : "left-1"}`} /></button>
                </div>
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div><p className="text-xs font-extrabold">Sign out</p><p className="mt-1 text-[10px] text-muted">End your current demo session.</p></div>
                    <button type="button" onClick={onLogout} className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-xs font-bold text-red-600 transition hover:bg-red-50 dark:border-red-500/20 dark:hover:bg-red-500/10"><LogOut size={15} /> Sign out</button>
                </div>
            </div>
            <p className="mt-5 text-[10px] text-muted">These preference switches are visual demo controls and are not connected to a server.</p>
        </>
    );
}
