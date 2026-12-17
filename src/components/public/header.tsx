
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    ArrowUpRight,
    GraduationCap,
    Menu,
    X,
    ChevronDown,
    LayoutDashboard,
    LogOut,
    UserRound,
} from "lucide-react";

import ThemeToggle from "@/components/shared/theme-toggle";
import StudentAuthModal from "@/components/public/student-auth-modal";

import {
    getCurrentSession,
    logoutDemoUser,
} from "@/lib/auth/demo-auth";

import {
    getStorageItem,
} from "@/lib/storage/local-storage";

import { STORAGE_KEYS } from "@/lib/storage/storage-keys";

import type { DemoSession } from "@/types/auth";
import type { Student } from "@/types/student";

const navigation = [
    { label: "Home", href: "/", route: "/" },
    { label: "About", href: "/about", route: "/about" },
    { label: "Programmes", href: "/courses", route: "/courses" },
    { label: "Admissions", href: "/admissions", route: "/admissions" },
    { label: "Contact", href: "/contact", route: "/contact" },
];

export default function Header() {
    const pathname = usePathname();
    const router = useRouter();

    const [authOpen, setAuthOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const [session, setSession] = useState<DemoSession | null>(null);
    const [student, setStudent] = useState<Student | null>(null);
    const [profileOpen, setProfileOpen] = useState(false);

    const profileRef = useRef<HTMLDivElement>(null);

    const isStudentLoggedIn = session?.role === "student";

    // Read current login session and student profile.
    const syncSession = () => {
        const currentSession = getCurrentSession();

        if (!currentSession || currentSession.role !== "student") {
            setSession(null);
            setStudent(null);
            setProfileOpen(false);
            return;
        }

        setSession(currentSession);

        const students = getStorageItem<Student[]>(
            STORAGE_KEYS.STUDENTS,
            [],
        );

        const currentStudent =
            students.find(
                (item) => item.id === currentSession.linkedRecordId,
            ) ?? null;

        setStudent(currentStudent);
    };

    // Sync session on initial load and route changes.
    useEffect(() => {
        syncSession();
    }, [pathname]);

    // Listen for session changes in local storage.
    useEffect(() => {
        const handleStorageChange = () => {
            syncSession();
        };

        window.addEventListener("storage", handleStorageChange);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    // Close profile dropdown when clicking outside.
    useEffect(() => {
        if (!profileOpen) return;

        const handleOutsideClick = (event: MouseEvent) => {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target as Node)
            ) {
                setProfileOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        window.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            window.removeEventListener("keydown", handleEscape);
        };
    }, [profileOpen]);

    const isActive = (route: string) => {
        if (route === "/") {
            return pathname === "/";
        }

        return pathname === route || pathname.startsWith(`${route}/`);
    };

    const openStudentLogin = () => {
        setMobileMenuOpen(false);
        setAuthOpen(true);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    // Student name and initials.
    const studentName =
        student
            ? `${student.firstName} ${student.lastName}`.trim()
            : session?.name ?? "Student";

    const initials = studentName
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("") || "ST";

    const profileImage = student?.profileImage;

    // Logout and return to the public homepage.
    const handleLogout = () => {
        logoutDemoUser();

        setSession(null);
        setStudent(null);
        setProfileOpen(false);
        setMobileMenuOpen(false);

        router.replace("/");
        router.refresh();
    };

    const openDashboard = () => {
        setProfileOpen(false);
        setMobileMenuOpen(false);
        router.push("/student");
    };

    // Reusable student profile dropdown.
    // Reusable student profile dropdown.
    const profileMenu = (
        <div className="relative" ref={profileRef}>
            <button
                type="button"
                onClick={(event) => {
                    event.stopPropagation();
                    setProfileOpen((previous) => !previous);
                }}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex max-w-[210px] items-center gap-2.5 rounded-xl border border-border bg-surface px-2.5 py-2 transition hover:border-primary/50 hover:bg-surface-card"
            >
                {profileImage ? (
                    <img
                        src={profileImage}
                        alt={studentName}
                        className="h-9 w-9 shrink-0 rounded-full border border-border object-cover"
                    />
                ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-white">
                        {initials}
                    </div>
                )}

                <span className="min-w-0 text-left">
                    <span className="block truncate text-xs font-bold text-foreground">
                        {studentName}
                    </span>
                    <span className="block text-[10px] font-medium text-muted">
                        Student
                    </span>
                </span>

                <ChevronDown
                    size={15}
                    className={`shrink-0 text-muted transition-transform ${profileOpen ? "rotate-180" : ""
                        }`}
                />
            </button>

            {profileOpen && (
                <div
                    role="menu"
                    className="absolute right-0 top-[calc(100%+12px)] z-[100] w-60 overflow-hidden rounded-2xl border border-border bg-background p-2 shadow-2xl shadow-black/10"
                >
                    <div className="flex items-center gap-3 border-b border-border px-3 py-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-sm font-extrabold text-white">
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt={studentName}
                                    className="h-full w-full object-cover"
                                />
                            ) : initials}
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-foreground">
                                {studentName}
                            </p>
                            <p className="truncate text-xs text-muted">
                                {session?.email}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        role="menuitem"
                        onClick={openDashboard}
                        className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-foreground transition hover:bg-primary/10 hover:text-primary"
                    >
                        <LayoutDashboard size={17} />
                        Dashboard
                    </button>

                    <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                        <LogOut size={17} />
                        Logout
                    </button>
                </div>
            )}
        </div>
    );

    // Header shadow on scroll.
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close mobile menu and profile dropdown when route changes.
    useEffect(() => {
        setMobileMenuOpen(false);
        setProfileOpen(false);

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, [pathname]);

    // Close mobile menu with Escape key.
    useEffect(() => {
        if (!mobileMenuOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <header
                className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled
                    ? "border-border/80 bg-background/95 shadow-lg shadow-black/5 backdrop-blur-2xl"
                    : "border-border/50 bg-background/80 backdrop-blur-xl"
                    }`}
            >
                <div className="container-width flex h-[78px] items-center justify-between gap-5">

                    {/* College Brand */}
                    <Link
                        href="/"
                        onClick={closeMobileMenu}
                        className="group flex shrink-0 items-center gap-3"
                        aria-label="College of Advanced Technology homepage"
                    >
                        <div className="relative flex h-12 w-12 items-center justify-center">
                            <div className="absolute inset-0 rotate-45 rounded-[15px] bg-gradient-to-br from-primary via-blue-500 to-secondary shadow-lg shadow-primary/25 transition duration-500 group-hover:rotate-[135deg]" />

                            <div className="absolute inset-[2px] rotate-45 rounded-[13px] border border-white/30" />

                            <GraduationCap
                                size={26}
                                strokeWidth={2}
                                className="relative z-10 text-white transition duration-300 group-hover:scale-110"
                            />

                            <span className="absolute -bottom-1 -right-1 z-20 h-3.5 w-3.5 rounded-full border-2 border-background bg-secondary" />
                        </div>

                        <div className="min-w-0">
                            <p className="whitespace-nowrap text-[13px] font-extrabold tracking-[0.045em] text-foreground transition-colors sm:text-[15px]">
                                COLLEGE OF ADVANCED
                            </p>

                            <div className="mt-1 flex items-center gap-2">
                                <span className="h-px w-5 bg-secondary" />

                                <p className="text-[10px] font-bold tracking-[0.25em] text-secondary sm:text-[11px]">
                                    TECHNOLOGY · KENYA
                                </p>
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden h-full items-center gap-1 xl:flex"
                    >
                        {navigation.map((item) => {
                            const active = isActive(item.route);

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={`group relative flex h-full items-center px-3.5 text-[13px] font-semibold transition-colors duration-300 ${active
                                        ? "text-primary"
                                        : "text-muted hover:text-foreground"
                                        }`}
                                >
                                    {item.label}

                                    <span
                                        className={`absolute bottom-[17px] left-3.5 right-3.5 h-[2px] origin-center rounded-full bg-primary transition-transform duration-300 ${active
                                            ? "scale-x-100"
                                            : "scale-x-0 group-hover:scale-x-100"
                                            }`}
                                    />

                                    {active && (
                                        <span className="absolute bottom-[13px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-secondary" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>


                    {/* Header Actions */}
                    <div className="flex shrink-0 items-center gap-2 xl:gap-3">
                        <ThemeToggle />

                        <div className="hidden h-7 w-px bg-border xl:block" />

                        {/* Only ONE profile dropdown instance for desktop and mobile */}
                        {isStudentLoggedIn ? (
                            profileMenu
                        ) : (
                            <>
                                {/* Desktop Login */}
                                <button
                                    type="button"
                                    onClick={openStudentLogin}
                                    className="group hidden items-center gap-2.5 rounded-xl bg-primary px-5 py-3 text-[13px] font-bold text-white shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-0.5 hover:brightness-110 xl:flex"
                                >
                                    Student Portal
                                    <ArrowUpRight size={16} />
                                </button>
                            </>
                        )}

                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((value) => !value)}
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-navigation"
                            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 xl:hidden ${mobileMenuOpen
                                ? "border-primary bg-primary text-white"
                                : "border-border bg-surface text-foreground hover:border-primary hover:text-primary"
                                }`}
                        >
                            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
                        </button>
                    </div>

                </div>

                {/* Mobile Navigation */}
                <div
                    id="mobile-navigation"
                    aria-hidden={!mobileMenuOpen}
                    className={`grid overflow-hidden border-t border-border/70 bg-background transition-[grid-template-rows,opacity] duration-300 xl:hidden ${mobileMenuOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "pointer-events-none grid-rows-[0fr] border-transparent opacity-0"
                        }`}
                >
                    <div className="overflow-hidden">
                        <nav className="container-width flex flex-col gap-1 py-4">
                            {navigation.map((item) => {
                                const active = isActive(item.route);

                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        tabIndex={mobileMenuOpen ? 0 : -1}
                                        aria-current={active ? "page" : undefined}
                                        onClick={closeMobileMenu}
                                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${active
                                            ? "bg-primary/10 text-primary"
                                            : "text-foreground hover:bg-surface-card"
                                            }`}
                                    >
                                        <span>{item.label}</span>

                                        {active ? (
                                            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                                        ) : (
                                            <ArrowUpRight
                                                size={15}
                                                className="text-muted"
                                            />
                                        )}
                                    </Link>
                                );
                            })}

                            {!isStudentLoggedIn && (
                                <>
                                    <div className="my-3 h-px bg-border" />

                                    <button
                                        type="button"
                                        onClick={openStudentLogin}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:brightness-110"
                                    >
                                        Student Login / Sign Up
                                        <ArrowUpRight size={17} />
                                    </button>

                                    <p className="mt-3 text-center text-xs text-muted">
                                        Access your student learning portal
                                    </p>
                                </>
                            )}
                        </nav>
                    </div>
                </div>
            </header>

            {/* Student Login / Signup Modal */}
            <StudentAuthModal
                open={authOpen}
                onClose={() => setAuthOpen(false)}
            />
        </>
    );
}
