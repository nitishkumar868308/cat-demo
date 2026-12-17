
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
    Menu,
    X,
    ChevronDown,
    Globe,
    Bell,
    GraduationCap,
} from "lucide-react";

import ThemeToggle from "@/components/shared/theme-toggle";
import {
    getCurrentSession,
    logoutDemoUser,
} from "@/lib/auth/demo-auth";
import type { DemoSession } from "@/types/auth";

const navigationGroups = [
    {
        title: "MY LEARNING",
        items: [
            {
                label: "Overview",
                href: "/student",
                icon: LayoutDashboard,
            },
            {
                label: "My Courses",
                href: "/student/courses",
                icon: BookOpen,
            },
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
                label: "Assignments",
                href: "/student/assignments",
                icon: FileText,
            },
            {
                label: "Results & Grades",
                href: "/student/results",
                icon: Award,
            },
        ],
    },
    {
        title: "CAMPUS",
        items: [
            {
                label: "Fees & Payments",
                href: "/student/fees",
                icon: Wallet,
            },
            {
                label: "Study Resources",
                href: "/student/resources",
                icon: Library,
            },
            {
                label: "Announcements",
                href: "/student/announcements",
                icon: Megaphone,
            },
        ],
    },
    {
        title: "PERSONAL",
        items: [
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

interface StudentShellProps {
    children: ReactNode;
    title: string;
    description?: string;
}

export default function StudentShell({
    children,
    title,
    description,
}: StudentShellProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [session, setSession] = useState<DemoSession | null>(null);
    const [ready, setReady] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);

    useEffect(() => {
        const currentSession = getCurrentSession();

        if (!currentSession) {
            router.replace("/login");
            return;
        }

        if (currentSession.role !== "student") {
            router.replace(
                currentSession.role === "admin" ? "/admin" : "/staff",
            );
            return;
        }

        setSession(currentSession);
        setReady(true);
    }, [router]);

    useEffect(() => {
        setDrawerOpen(false);
        setProfileMenuOpen(false);
    }, [pathname]);

    const initials = (session?.name || "Student")
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    const handleLogout = () => {
        logoutDemoUser();
        toast.success("Signed out successfully");
        router.replace("/login");
    };

    if (!ready || !session) {
        return (
            <div className="student-portal flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[var(--sp-border)] border-t-[var(--sp-primary)]" />
                    <p className="mt-4 text-sm text-[var(--sp-muted)]">
                        Loading student workspace...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="student-portal min-h-screen bg-[var(--sp-bg)] text-[var(--sp-text)]">
            {/* Mobile navigation overlay */}
            {drawerOpen && (
                <button
                    type="button"
                    aria-label="Close navigation overlay"
                    onClick={() => setDrawerOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                />
            )}

            {/* Student Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[var(--sp-border)] bg-[var(--sp-sidebar)] transition-transform duration-300 ${drawerOpen ? "translate-x-0" : "-translate-x-full"
                    } lg:translate-x-0`}
            >
                <div className="flex h-[76px] items-center justify-between border-b border-[var(--sp-border)] px-5">
                    <Link href="/student" className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--sp-primary)] text-white">
                            <GraduationCap size={23} />
                        </span>

                        <span>
                            <b className="block text-lg tracking-tight">
                                CAT <span className="text-[var(--sp-accent)]">Portal</span>
                            </b>
                            <small className="text-[10px] uppercase tracking-[.18em] text-[var(--sp-muted)]">
                                Student workspace
                            </small>
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        className="rounded-lg p-2 lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Student identity */}
                <div className="m-4 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-3">
                    <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--sp-primary)] text-sm font-bold text-white">
                            {initials}
                        </span>

                        <span className="min-w-0">
                            <b className="block truncate text-sm">
                                {session.name}
                            </b>
                            <small className="text-xs text-[var(--sp-muted)]">
                                Student account
                            </small>
                        </span>
                    </div>

                    <p className="mt-3 flex items-center gap-2 text-xs text-[var(--sp-success)]">
                        <span className="h-2 w-2 rounded-full bg-current" />
                        Active account
                    </p>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-6 overflow-y-auto px-4 pb-5">
                    {navigationGroups.map((group) => (
                        <section key={group.title}>
                            <p className="mb-2 px-3 text-[10px] font-bold tracking-[.18em] text-[var(--sp-muted)]">
                                {group.title}
                            </p>

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;

                                    const active =
                                        item.href === "/student"
                                            ? pathname === item.href
                                            : pathname === item.href ||
                                            pathname.startsWith(
                                                item.href + "/",
                                            );

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${active
                                                    ? "bg-[var(--sp-primary)] text-white shadow-md"
                                                    : "text-[var(--sp-muted)] hover:bg-[var(--sp-hover)] hover:text-[var(--sp-text)]"
                                                }`}
                                        >
                                            <Icon size={18} />
                                            {item.label}

                                            {active && (
                                                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </section>
                    ))}
                </nav>

                {/* Sidebar footer */}
                <div className="border-t border-[var(--sp-border)] p-4">
                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[var(--sp-muted)] hover:bg-[var(--sp-hover)]"
                    >
                        <Globe size={17} />
                        Public website
                    </Link>

                    <button
                        type="button"
                        onClick={() => setLogoutModalOpen(true)}
                        className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--sp-danger)] hover:bg-[var(--sp-danger-bg)]"
                    >
                        <LogOut size={17} />
                        Sign out
                    </button>
                </div>
            </aside>

            {/* Main workspace */}
            <div className="min-h-screen lg:pl-[270px]">
                {/* Header */}
                <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[var(--sp-border)] bg-[var(--sp-header)]/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setDrawerOpen(true)}
                            aria-label="Open navigation"
                            className="rounded-xl border border-[var(--sp-border)] p-2.5 lg:hidden"
                        >
                            <Menu size={19} />
                        </button>

                        <div className="min-w-0">
                            <h1 className="truncate text-lg font-extrabold sm:text-xl">
                                {title}
                            </h1>
                            <p className="hidden truncate text-xs text-[var(--sp-muted)] sm:block">
                                {description || "Your academic workspace"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <span className="hidden rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] px-3 py-2 text-xs text-[var(--sp-muted)] md:block">
                            Academic year 2026
                        </span>

                        <ThemeToggle />

                        <button
                            type="button"
                            onClick={() =>
                                router.push("/student/announcements")
                            }
                            aria-label="View announcements"
                            className="rounded-xl border border-[var(--sp-border)] p-2.5 text-[var(--sp-muted)] hover:bg-[var(--sp-hover)]"
                        >
                            <Bell size={18} />
                        </button>

                        {/* Profile dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() =>
                                    setProfileMenuOpen((value) => !value)
                                }
                                className="flex items-center gap-2 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-1.5 pr-2.5"
                            >
                                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--sp-primary)] text-xs font-bold text-white">
                                    {initials}
                                </span>
                                <ChevronDown size={15} />
                            </button>

                            {profileMenuOpen && (
                                <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-2 shadow-2xl">
                                    <div className="border-b border-[var(--sp-border)] px-3 py-3">
                                        <b className="block truncate text-sm">
                                            {session.name}
                                        </b>
                                        <small className="block truncate text-[var(--sp-muted)]">
                                            {session.email}
                                        </small>
                                    </div>

                                    <Link
                                        href="/student/profile"
                                        className="block rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--sp-hover)]"
                                    >
                                        My profile
                                    </Link>

                                    <Link
                                        href="/student/settings"
                                        className="block rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--sp-hover)]"
                                    >
                                        Settings
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setProfileMenuOpen(false);
                                            setLogoutModalOpen(true);
                                        }}
                                        className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-[var(--sp-danger)] hover:bg-[var(--sp-danger-bg)]"
                                    >
                                        Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>

            {/* Logout confirmation modal */}
            {logoutModalOpen && (
                <div className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="student-logout-title"
                        className="w-full max-w-sm rounded-3xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-6 shadow-2xl"
                    >
                        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--sp-danger-bg)] text-[var(--sp-danger)]">
                            <LogOut size={24} />
                        </div>

                        <h2
                            id="student-logout-title"
                            className="mt-4 text-center text-xl font-extrabold"
                        >
                            Sign out?
                        </h2>

                        <p className="mt-2 text-center text-sm text-[var(--sp-muted)]">
                            Are you sure you want to leave your student portal?
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setLogoutModalOpen(false)}
                                className="flex-1 rounded-xl border border-[var(--sp-border)] px-4 py-3 text-sm font-bold"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex-1 rounded-xl bg-[var(--sp-danger)] px-4 py-3 text-sm font-bold text-white"
                            >
                                Sign out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
