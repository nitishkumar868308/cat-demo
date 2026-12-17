
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import {
    GraduationCap,
    LayoutDashboard,
    LogOut,
    Globe,
    Menu,
    X,
} from "lucide-react";

import ThemeToggle from "@/components/shared/theme-toggle";
import {
    getCurrentSession,
    logoutDemoUser,
} from "@/lib/auth/demo-auth";
import { getDashboardPath } from "@/lib/auth/permissions";
import type { DemoSession, UserRole } from "@/types/auth";

interface DashboardShellProps {
    role: UserRole;
    title: string;
    description: string;
    children: ReactNode;
}

export default function DashboardShell({
    role,
    title,
    description,
    children,
}: DashboardShellProps) {
    const router = useRouter();

    const [session, setSession] = useState<DemoSession | null>(null);
    const [ready, setReady] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const currentSession = getCurrentSession();

        if (!currentSession) {
            router.replace("/login");
            return;
        }

        if (currentSession.role !== role) {
            router.replace(getDashboardPath(currentSession.role));
            return;
        }

        setSession(currentSession);
        setReady(true);
    }, [role, router]);

    const handleLogout = () => {
        const loggedOut = logoutDemoUser();

        if (!loggedOut) {
            toast.error("Unable to sign out. Please try again.");
            return;
        }

        toast.success("You have signed out successfully.");
        router.replace("/login");
    };

    if (!ready || !session) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-border border-t-primary" />
                    <p className="mt-4 text-sm text-muted">
                        Preparing your dashboard...
                    </p>
                </div>
            </main>
        );
    }

    const roleLabel = {
        admin: "Administration",
        staff: "Staff Workspace",
        student: "Student Portal",
    }[role];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="flex min-h-screen">
                {mobileMenuOpen && (
                    <button
                        type="button"
                        aria-label="Close navigation"
                        onClick={() => setMobileMenuOpen(false)}
                        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-surface transition-transform duration-300 lg:static lg:translate-x-0 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <div className="flex h-20 items-center justify-between border-b border-border px-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                                <GraduationCap size={25} />
                            </div>
                            <div>
                                <p className="text-sm font-bold">CAT COLLEGE</p>
                                <p className="text-xs text-muted">KENYA</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(false)}
                            aria-label="Close menu"
                            className="rounded-lg p-2 text-muted hover:bg-surface-card lg:hidden"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="px-5 pt-7">
                        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                            Workspace
                        </p>

                        <div className="flex items-center gap-3 rounded-xl bg-primary/10 px-4 py-3 text-primary">
                            <LayoutDashboard size={19} />
                            <span className="text-sm font-semibold">Overview</span>
                        </div>
                    </div>

                    <div className="mt-auto border-t border-border p-5">
                        <Link
                            href="/"
                            className="mb-3 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted transition hover:bg-surface-card hover:text-foreground"
                        >
                            <Globe size={18} />
                            Visit Public Website
                        </Link>

                        <div className="flex items-center gap-3 rounded-xl bg-surface-card p-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary">
                                {session.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold">
                                    {session.name}
                                </p>
                                <p className="truncate text-xs text-muted">
                                    {roleLabel}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="mt-3 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted transition hover:bg-red-500/10 hover:text-red-500"
                        >
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                </aside>

                <div className="min-w-0 flex-1">
                    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(true)}
                                aria-label="Open navigation"
                                className="rounded-xl border border-border p-2 text-muted hover:text-foreground lg:hidden"
                            >
                                <Menu size={20} />
                            </button>

                            <div>
                                <p className="text-xs text-muted">{roleLabel}</p>
                                <h1 className="text-lg font-bold sm:text-xl">
                                    {title}
                                </h1>
                            </div>
                        </div>

                        <ThemeToggle />
                    </header>

                    <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-7 lg:p-9">
                        <div className="mb-8">
                            <p className="text-sm text-muted">
                                Welcome back, {session.name}
                            </p>
                            <p className="mt-1 text-sm text-muted">
                                {description}
                            </p>
                        </div>

                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
