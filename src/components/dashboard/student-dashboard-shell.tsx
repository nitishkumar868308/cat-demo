
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import toast from "react-hot-toast";
import {
    LayoutDashboard,
    BookOpen,
    ClipboardCheck,
    CalendarDays,
    FileText,
    Award,
    Wallet,
    Library,
    Megaphone,
    UserRound,
    Settings,
    LogOut,
    Globe,
    Menu,
    X,
    GraduationCap,
    ChevronRight,
    Bell,
    Sun,
    Moon,
    Monitor,
    AlertTriangle,
} from "lucide-react";

import ThemeToggle from "@/components/shared/theme-toggle";
import {
    getCurrentSession,
    logoutDemoUser,
} from "@/lib/auth/demo-auth";
import { getDashboardPath } from "@/lib/auth/permissions";
import type { DemoSession, UserRole } from "@/types/auth";

interface StudentDashboardShellProps {
    role: UserRole;
    title: string;
    description: string;
    children: ReactNode;
}

const studentNavigation = [
    {
        label: "My Learning",
        items: [
            {
                label: "Dashboard",
                href: "/student",
                icon: LayoutDashboard,
            },
            {
                label: "My Courses",
                href: "/student/courses",
                icon: BookOpen,
            },
            {
                label: "Assignments",
                href: "/student/assignments",
                icon: FileText,
            },
            {
                label: "Study Resources",
                href: "/student/resources",
                icon: Library,
            },
        ],
    },
    {
        label: "Academic",
        items: [
            {
                label: "Attendance",
                href: "/student/attendance",
                icon: ClipboardCheck,
            },
            {
                label: "Timetable",
                href: "/student/timetable",
                icon: CalendarDays,
            },
            {
                label: "Results & Grades",
                href: "/student/results",
                icon: Award,
            },
        ],
    },
    {
        label: "My Account",
        items: [
            {
                label: "Fees & Payments",
                href: "/student/fees",
                icon: Wallet,
            },
            {
                label: "Announcements",
                href: "/student/announcements",
                icon: Megaphone,
            },
            {
                label: "My Profile",
                href: "/student/profile",
                icon: UserRound,
            },
            {
                label: "Settings",
                href: "/student/settings",
                icon: Settings,
            },
        ],
    },
];

export default function StudentDashboardShell({
    role,
    title,
    description,
    children,
}: StudentDashboardShellProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [session, setSession] = useState<DemoSession | null>(null);
    const [ready, setReady] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    useEffect(() => {
        const currentSession = getCurrentSession();

        if (!currentSession) {
            router.replace("/login");
            return;
        }

        if (currentSession.role !== "student" || role !== "student") {
            router.replace(getDashboardPath(currentSession.role));
            return;
        }

        setSession(currentSession);
        setReady(true);
    }, [role, router]);

    useEffect(() => {
        setMobileMenuOpen(false);
        setNotificationsOpen(false);
    }, [pathname]);

    const handleLogout = () => {
        const loggedOut = logoutDemoUser();

        if (!loggedOut) {
            toast.error("Unable to sign out. Please try again.");
            return;
        }

        setLogoutModalOpen(false);
        toast.success("You have signed out successfully.");
        router.replace("/login");
    };

    if (!ready || !session) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-border border-t-primary" />
                    <p className="mt-4 text-sm text-muted">
                        Preparing your student workspace...
                    </p>
                </div>
            </main>
        );
    }

    const firstName = session.name.split(" ")[0];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="flex min-h-screen">

                {/* Mobile overlay */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.button
                            type="button"
                            aria-label="Close student navigation"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                        />
                    )}
                </AnimatePresence>

                {/* Student Sidebar */}
                <aside
                    className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-border bg-surface transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${mobileMenuOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                        }`}
                >
                    {/* Logo */}
                    <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-border px-5">
                        <Link href="/student" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/20">
                                <GraduationCap size={25} />
                            </div>

                            <div>
                                <p className="text-sm font-extrabold tracking-wide">
                                    CAT STUDENT
                                </p>
                                <p className="text-[11px] text-muted">
                                    Learning Portal
                                </p>
                            </div>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(false)}
                            aria-label="Close menu"
                            className="rounded-xl p-2 text-muted hover:bg-surface-card lg:hidden"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Student identity */}
                    <div className="mx-4 mt-5 rounded-2xl border border-primary/15 bg-primary/5 p-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-lg font-bold text-primary">
                                {session.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold">
                                    {session.name}
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                    Student Account
                                </p>
                            </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-secondary">
                            <span className="h-2 w-2 rounded-full bg-secondary" />
                            Local Demo Account
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto px-4 py-6">
                        {studentNavigation.map((group) => (
                            <div key={group.label}>
                                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted/80">
                                    {group.label}
                                </p>

                                <div className="space-y-1">
                                    {group.items.map((item) => {
                                        const Icon = item.icon;
                                        const active =
                                            item.href === "/student"
                                                ? pathname === item.href
                                                : pathname === item.href ||
                                                pathname.startsWith(
                                                    `${item.href}/`,
                                                );

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() =>
                                                    setMobileMenuOpen(false)
                                                }
                                                className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition ${active
                                                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                                                        : "text-muted hover:bg-surface-card hover:text-foreground"
                                                    }`}
                                            >
                                                <Icon
                                                    size={18}
                                                    className={
                                                        active
                                                            ? "text-white"
                                                            : "text-muted transition group-hover:text-primary"
                                                    }
                                                />
                                                <span className="flex-1">
                                                    {item.label}
                                                </span>
                                                {active && (
                                                    <ChevronRight size={15} />
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </nav>

                    {/* Sidebar bottom */}
                    <div className="shrink-0 border-t border-border p-4">
                        <Link
                            href="/"
                            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted transition hover:bg-surface-card hover:text-foreground"
                        >
                            <Globe size={18} />
                            Visit College Website
                        </Link>

                        <button
                            type="button"
                            onClick={() => setLogoutModalOpen(true)}
                            className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                        >
                            <LogOut size={18} />
                            Sign Out
                        </button>

                        <p className="mt-4 text-center text-[10px] text-muted">
                            CAT Student Portal · Demo Version
                        </p>
                    </div>
                </aside>

                {/* Main workspace */}
                <div className="min-w-0 flex-1">

                    {/* Student topbar */}
                    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-7">
                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(true)}
                                aria-label="Open student navigation"
                                className="rounded-xl border border-border p-2.5 text-muted transition hover:bg-surface-card hover:text-foreground lg:hidden"
                            >
                                <Menu size={20} />
                            </button>

                            <div className="min-w-0">
                                <p className="text-[11px] font-medium text-secondary">
                                    STUDENT WORKSPACE
                                </p>
                                <h1 className="truncate text-base font-bold sm:text-lg">
                                    {title}
                                </h1>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                            <div className="hidden text-right sm:block">
                                <p className="text-xs font-semibold">
                                    {firstName}
                                </p>
                                <p className="text-[10px] text-muted">
                                    Student
                                </p>
                            </div>

                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setNotificationsOpen((value) => !value)
                                    }
                                    aria-label="Notifications"
                                    className={`relative flex h-10 w-10 items-center justify-center rounded-xl border border-border transition hover:bg-surface-card ${notificationsOpen
                                            ? "bg-surface-card text-primary"
                                            : "text-muted"
                                        }`}
                                >
                                    <Bell size={19} />
                                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-secondary ring-2 ring-background" />
                                </button>

                                <AnimatePresence>
                                    {notificationsOpen && (
                                        <motion.div
                                            initial={{
                                                opacity: 0,
                                                y: 8,
                                                scale: 0.97,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                                scale: 1,
                                            }}
                                            exit={{
                                                opacity: 0,
                                                y: 8,
                                                scale: 0.97,
                                            }}
                                            className="absolute right-0 top-14 z-50 w-[min(320px,calc(100vw-32px))] rounded-2xl border border-border bg-surface p-5 shadow-2xl"
                                        >
                                            <div className="flex items-center justify-between">
                                                <h3 className="font-bold">
                                                    Notifications
                                                </h3>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setNotificationsOpen(false)
                                                    }
                                                    className="rounded-lg p-1 text-muted hover:bg-surface-card"
                                                >
                                                    <X size={17} />
                                                </button>
                                            </div>

                                            <div className="mt-5 rounded-xl border border-dashed border-border p-5 text-center">
                                                <Bell
                                                    size={22}
                                                    className="mx-auto text-muted"
                                                />
                                                <p className="mt-2 text-sm font-semibold">
                                                    All caught up!
                                                </p>
                                                <p className="mt-1 text-xs text-muted">
                                                    New student notifications will appear here.
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <ThemeToggle />

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white shadow-md">
                                {session.name.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </header>

                    {/* Page content */}
                    <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-7 lg:p-9">
                        <div className="mb-7">
                            <p className="text-sm font-semibold">
                                Welcome back, {firstName}!
                            </p>
                            <p className="mt-1 text-xs leading-6 text-muted sm:text-sm">
                                {description}
                            </p>
                        </div>

                        {children}
                    </main>
                </div>
            </div>

            {/* Logout confirmation modal */}
            <AnimatePresence>
                {logoutModalOpen && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                setLogoutModalOpen(false);
                            }
                        }}
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="student-logout-title"
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.97 }}
                            className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 shadow-2xl sm:p-7"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                                <AlertTriangle size={24} />
                            </div>

                            <h2
                                id="student-logout-title"
                                className="mt-5 text-xl font-bold"
                            >
                                Sign out of your account?
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-muted">
                                You will be signed out of your student portal
                                and returned to the login page.
                            </p>

                            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={() => setLogoutModalOpen(false)}
                                    className="rounded-xl border border-border px-5 py-3 text-sm font-semibold transition hover:bg-surface-card"
                                >
                                    Stay Logged In
                                </button>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="rounded-xl bg-red-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-600"
                                >
                                    Yes, Sign Out
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}