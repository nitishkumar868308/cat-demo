
"use client";

import { useEffect, useState } from "react";
import {
    BookOpen,
    Users,
    GraduationCap,
    Wallet,
    ClipboardCheck,
    CalendarDays,
    FileText,
    Clock3,
} from "lucide-react";

import DashboardShell from "./dashboard-shell";

import { STORAGE_KEYS } from "@/lib/storage/storage-keys";
import { getStorageItem } from "@/lib/storage/local-storage";
import { getCurrentSession } from "@/lib/auth/demo-auth";

import type { UserRole, DemoSession } from "@/types/auth";
import type { Student } from "@/types/student";
import type { StaffMember } from "@/types/staff";
import type { Course } from "@/types/course";
import StudentDashboardShell from "./student-dashboard-shell";

interface PortalDashboardProps {
    role: UserRole;
}

interface DashboardStats {
    label: string;
    value: string;
    description: string;
    icon: typeof Users;
}

export default function PortalDashboard({
    role,
}: PortalDashboardProps) {
    const [stats, setStats] = useState<DashboardStats[]>([]);
    const [session, setSession] = useState<DemoSession | null>(null);
    const [dataReady, setDataReady] = useState(false);

    useEffect(() => {
        const currentSession = getCurrentSession();

        if (!currentSession) return;

        setSession(currentSession);

        const students = getStorageItem<Student[]>(
            STORAGE_KEYS.STUDENTS,
            [],
        );

        const staff = getStorageItem<StaffMember[]>(
            STORAGE_KEYS.STAFF,
            [],
        );

        const courses = getStorageItem<Course[]>(
            STORAGE_KEYS.COURSES,
            [],
        );

        if (role === "admin") {
            setStats([
                {
                    label: "Total Students",
                    value: students.length.toLocaleString(),
                    description: "Demo student records",
                    icon: GraduationCap,
                },
                {
                    label: "Total Staff",
                    value: staff.length.toLocaleString(),
                    description: "Demo staff records",
                    icon: Users,
                },
                {
                    label: "Active Courses",
                    value: courses.filter((course) => course.status === "active").length.toString(),
                    description: "Available demo programmes",
                    icon: BookOpen,
                },
                {
                    label: "Applications",
                    value: "0",
                    description: "No applications submitted yet",
                    icon: FileText,
                },
            ]);
        }

        if (role === "staff") {
            setStats([
                {
                    label: "Total Students",
                    value: students.length.toString(),
                    description: "Demo student records",
                    icon: GraduationCap,
                },
                {
                    label: "Available Courses",
                    value: courses.length.toString(),
                    description: "Demo programmes",
                    icon: BookOpen,
                },
                {
                    label: "Attendance",
                    value: "0",
                    description: "Attendance records",
                    icon: ClipboardCheck,
                },
                {
                    label: "Assignments",
                    value: "0",
                    description: "No assignments created",
                    icon: FileText,
                },
            ]);
        }

        if (role === "student") {
            const student = students.find(
                (item) => item.id === currentSession.linkedRecordId,
            );

            const course = courses.find(
                (item) => item.id === student?.courseId,
            );

            setStats([
                {
                    label: "My Programme",
                    value: course?.name ?? "Not assigned",
                    description: "Current demo enrolment",
                    icon: BookOpen,
                },
                {
                    label: "Year of Study",
                    value: student?.yearOfStudy.toString() ?? "—",
                    description: "Academic year",
                    icon: GraduationCap,
                },
                {
                    label: "Attendance",
                    value: "—",
                    description: "No attendance records yet",
                    icon: ClipboardCheck,
                },
                {
                    label: "Fee Balance",
                    value: "KES 0",
                    description: "Demo balance placeholder",
                    icon: Wallet,
                },
            ]);
        }

        setDataReady(true);
    }, [role]);

    const title = {
        admin: "Admin Overview",
        staff: "Staff Overview",
        student: "My Learning Dashboard",
    }[role];

    const description = {
        admin: "Manage and monitor your college operations from one place.",
        staff: "Your teaching and academic workspace.",
        student: "Your academic information and learning activities.",
    }[role];

    const Shell = role === "student" ? StudentDashboardShell : DashboardShell;

    return (
        <Shell
            role={role}
            title={title}
            description={description}
        >
            {!dataReady || !session ? (
                <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
                    Loading dashboard information...
                </div>
            ) : (
                <div className="space-y-8">
                    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-7 text-white sm:p-10">
                        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/15" />
                        <div className="pointer-events-none absolute -right-4 -top-12 h-44 w-44 rounded-full border border-white/15" />

                        <div className="relative z-10 max-w-2xl">
                            <p className="text-sm font-medium text-white/75">
                                COLLEGE OF ADVANCED TECHNOLOGY
                            </p>

                            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                                Hello, {session.name.split(" ")[0]}!
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                                {role === "student"
                                    ? "Stay on top of your academic journey. Your learning information and activities are available here."
                                    : role === "staff"
                                        ? "Welcome to your workspace. Access your academic information and manage your teaching activities."
                                        : "Welcome to the administration workspace. Monitor your demo college data and management activities."}
                            </p>
                        </div>
                    </section>

                    <section>
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-bold">Quick Overview</h2>
                                <p className="mt-1 text-sm text-muted">
                                    Current information from your local demo data.
                                </p>
                            </div>

                            <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted">
                                Demo Environment
                            </span>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            {stats.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <article
                                        key={item.label}
                                        className="min-w-0 rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-primary"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <p className="text-sm font-medium text-muted">
                                                {item.label}
                                            </p>

                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                <Icon size={20} />
                                            </div>
                                        </div>

                                        <p className="mt-5 break-words text-2xl font-bold">
                                            {item.value}
                                        </p>

                                        <p className="mt-2 text-xs leading-5 text-muted">
                                            {item.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </section>

                    <section className="grid gap-5 lg:grid-cols-2">
                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                                    <CalendarDays size={20} />
                                </div>

                                <div>
                                    <h3 className="font-semibold">Upcoming Activities</h3>
                                    <p className="text-xs text-muted">
                                        Your scheduled activities
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 rounded-xl border border-dashed border-border bg-background px-4 py-8 text-center">
                                <Clock3 size={25} className="mx-auto text-muted" />
                                <p className="mt-3 text-sm font-medium">
                                    No upcoming activities
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                    Activities will appear here when added.
                                </p>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                    <FileText size={20} />
                                </div>

                                <div>
                                    <h3 className="font-semibold">Recent Updates</h3>
                                    <p className="text-xs text-muted">
                                        Latest portal information
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 rounded-xl border border-dashed border-border bg-background px-4 py-8 text-center">
                                <FileText size={25} className="mx-auto text-muted" />
                                <p className="mt-3 text-sm font-medium">
                                    No new updates
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                    New announcements will appear here.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </Shell>
    );
}
