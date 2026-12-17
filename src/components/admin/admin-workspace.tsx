
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Activity, ArrowUpRight, Bell, BookMarked, BookOpen, Building2,
    CalendarDays, ChartNoAxesCombined, CheckCircle2, ChevronRight,
    CircleDollarSign, ClipboardList, Clock3, Download, FileText,
    Globe, GraduationCap, LayoutDashboard, LogOut, Megaphone, Menu,
    MessageSquare, Pencil, Plus, Search, Settings, ShieldCheck,
    SlidersHorizontal, Trash2, Users, Wallet, X, Eye, RefreshCw,
} from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

import ThemeToggle from "@/components/shared/theme-toggle";
import { getCurrentSession, logoutDemoUser } from "@/lib/auth/demo-auth";
import { STORAGE_KEYS } from "@/lib/storage/storage-keys";
import type { Student } from "@/types/student";
import type { StaffMember } from "@/types/staff";
import type { Course } from "@/types/course";
import type { Department } from "@/types/department";

type AdminSection =
    | "Overview" | "Students" | "Staff" | "Courses" | "Departments"
    | "Admissions" | "Attendance" | "Timetable" | "Assignments & Results"
    | "Fees & Payments" | "Announcements" | "Website Content" | "Settings";

type DataRow = Record<string, unknown>;
type FieldType = "text" | "email" | "number" | "date" | "textarea" | "select";

type FieldConfig = {
    name: string;
    label: string;
    type?: FieldType;
    required?: boolean;
    options?: string[];
    placeholder?: string;
};

type ModalMode = "add" | "edit" | "view" | "delete";

const navigation: {
    label: AdminSection;
    icon: typeof LayoutDashboard;
    group: string;
}[] = [
        { label: "Overview", icon: LayoutDashboard, group: "MAIN MENU" },
        { label: "Students", icon: GraduationCap, group: "ACADEMICS" },
        { label: "Staff", icon: Users, group: "ACADEMICS" },
        { label: "Courses", icon: BookOpen, group: "ACADEMICS" },
        { label: "Departments", icon: Building2, group: "ACADEMICS" },
        { label: "Admissions", icon: ClipboardList, group: "ACADEMICS" },
        { label: "Attendance", icon: CalendarDays, group: "ACADEMICS" },
        { label: "Timetable", icon: Clock3, group: "ACADEMICS" },
        { label: "Assignments & Results", icon: BookMarked, group: "ACADEMICS" },
        { label: "Fees & Payments", icon: Wallet, group: "FINANCE" },
        { label: "Announcements", icon: Megaphone, group: "COMMUNICATION" },
        { label: "Website Content", icon: Globe, group: "MANAGEMENT" },
        { label: "Settings", icon: Settings, group: "MANAGEMENT" },
    ];

const descriptions: Record<AdminSection, string> = {
    Overview: "Monitor institutional performance, academic activity and financial performance.",
    Students: "Manage student profiles, enrolment information and academic status.",
    Staff: "Manage teaching and non-teaching staff members.",
    Courses: "Manage academic programmes, course details and tuition fees.",
    Departments: "Manage academic departments and department information.",
    Admissions: "Review applications and manage the admission process.",
    Attendance: "Review and manage student attendance records.",
    Timetable: "Manage class schedules and academic timetables.",
    "Assignments & Results": "Manage assignments, submissions and academic results.",
    "Fees & Payments": "Manage student fee records and payment information.",
    Announcements: "Create and manage announcements for the college community.",
    "Website Content": "Manage content displayed on the public college website.",
    Settings: "Review administrator account and workspace settings.",
};

const storageMap: Partial<Record<AdminSection, string>> = {
    Students: STORAGE_KEYS.STUDENTS,
    Staff: STORAGE_KEYS.STAFF,
    Courses: STORAGE_KEYS.COURSES,
    Departments: STORAGE_KEYS.DEPARTMENTS,
    Admissions: STORAGE_KEYS.APPLICATIONS,
    Attendance: STORAGE_KEYS.ATTENDANCE,
    Timetable: STORAGE_KEYS.TIMETABLE,
    "Assignments & Results": STORAGE_KEYS.ASSIGNMENTS,
    "Fees & Payments": STORAGE_KEYS.FEES,
    Announcements: STORAGE_KEYS.ANNOUNCEMENTS,
};

const fieldMap: Partial<Record<AdminSection, FieldConfig[]>> = {
    Students: [
        { name: "admissionNumber", label: "Admission Number", required: true },
        { name: "firstName", label: "First Name", required: true },
        { name: "lastName", label: "Last Name", required: true },
        { name: "email", label: "Email Address", type: "email", required: true },
        { name: "phone", label: "Phone Number", required: true },
        { name: "gender", label: "Gender", type: "select", options: ["male", "female", "other"], required: true },
        { name: "dateOfBirth", label: "Date of Birth", type: "date" },
        { name: "courseId", label: "Course ID", required: true },
        { name: "departmentId", label: "Department ID", required: true },
        { name: "intake", label: "Intake" },
        { name: "admissionDate", label: "Admission Date", type: "date" },
        { name: "studyMode", label: "Study Mode", type: "select", options: ["full-time", "part-time", "online"] },
        { name: "status", label: "Status", type: "select", options: ["active", "inactive", "graduated", "suspended"], required: true },
        { name: "yearOfStudy", label: "Year of Study", type: "number" },
        { name: "county", label: "County" },
        { name: "emergencyContact", label: "Emergency Contact" },
    ],
    Staff: [
        { name: "employeeNumber", label: "Employee Number", required: true },
        { name: "firstName", label: "First Name", required: true },
        { name: "lastName", label: "Last Name", required: true },
        { name: "email", label: "Email Address", type: "email", required: true },
        { name: "phone", label: "Phone Number" },
        { name: "role", label: "Role", type: "select", options: ["lecturer", "administrator", "accountant", "librarian", "support"] },
        { name: "departmentId", label: "Department ID" },
        { name: "designation", label: "Designation" },
        { name: "employmentType", label: "Employment Type", type: "select", options: ["full-time", "part-time", "contract"] },
        { name: "joiningDate", label: "Joining Date", type: "date" },
        { name: "status", label: "Status", type: "select", options: ["active", "inactive", "on-leave"] },
    ],
    Courses: [
        { name: "code", label: "Course Code", required: true },
        { name: "name", label: "Course Name", required: true },
        { name: "slug", label: "URL Slug" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "departmentId", label: "Department ID" },
        { name: "level", label: "Course Level", type: "select", options: ["certificate", "diploma", "higher-diploma", "professional"] },
        { name: "duration", label: "Duration" },
        { name: "tuitionFee", label: "Tuition Fee (KES)", type: "number" },
        { name: "status", label: "Status", type: "select", options: ["active", "draft", "inactive"] },
    ],
    Departments: [
        { name: "code", label: "Department Code", required: true },
        { name: "name", label: "Department Name", required: true },
        { name: "description", label: "Description", type: "textarea" },
        { name: "headOfDepartment", label: "Head of Department" },
        { name: "status", label: "Status", type: "select", options: ["active", "inactive"] },
    ],
    Admissions: [
        { name: "applicantName", label: "Applicant Name", required: true },
        { name: "email", label: "Email Address", type: "email", required: true },
        { name: "phone", label: "Phone Number" },
        { name: "course", label: "Applied Course", required: true },
        { name: "intake", label: "Intake" },
        { name: "applicationDate", label: "Application Date", type: "date" },
        { name: "status", label: "Application Status", type: "select", options: ["pending", "under-review", "approved", "rejected"] },
        { name: "notes", label: "Notes", type: "textarea" },
    ],
    Attendance: [
        { name: "studentId", label: "Student ID", required: true },
        { name: "courseName", label: "Course Name" },
        { name: "courseCode", label: "Course Code" },
        { name: "date", label: "Attendance Date", type: "date", required: true },
        { name: "status", label: "Status", type: "select", options: ["present", "absent", "late"] },
    ],
    Timetable: [
        { name: "courseName", label: "Course Name", required: true },
        { name: "courseCode", label: "Course Code" },
        { name: "day", label: "Day", type: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
        { name: "startTime", label: "Start Time" },
        { name: "endTime", label: "End Time" },
        { name: "room", label: "Room" },
        { name: "lecturer", label: "Lecturer" },
    ],
    "Assignments & Results": [
        { name: "title", label: "Assignment Title", required: true },
        { name: "studentId", label: "Student ID" },
        { name: "courseId", label: "Course ID" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "dueDate", label: "Due Date", type: "date" },
        { name: "status", label: "Status", type: "select", options: ["pending", "submitted", "graded", "overdue"] },
        { name: "score", label: "Score", type: "number" },
        { name: "maxScore", label: "Maximum Score", type: "number" },
    ],
    "Fees & Payments": [
        { name: "studentId", label: "Student ID", required: true },
        { name: "description", label: "Fee Description", required: true },
        { name: "amount", label: "Amount (KES)", type: "number", required: true },
        { name: "dueDate", label: "Due Date", type: "date" },
        { name: "status", label: "Payment Status", type: "select", options: ["pending", "paid", "overdue"] },
        { name: "reference", label: "Payment Reference" },
    ],
    Announcements: [
        { name: "title", label: "Announcement Title", required: true },
        { name: "message", label: "Message", type: "textarea", required: true },
        { name: "date", label: "Publish Date", type: "date" },
        { name: "category", label: "Category", type: "select", options: ["academic", "finance", "event", "general"] },
        { name: "priority", label: "Priority", type: "select", options: ["normal", "important"] },
    ],
};

function readLocal<T,>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;
    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function writeLocal(key: string, value: unknown) {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("cat-storage-updated", { detail: { key } }));
}

function formatKES(value: number) {
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(Number.isFinite(value) ? value : 0);
}

function displayValue(value: unknown): string {
    if (value === null || value === undefined || value === "") return "—";
    if (typeof value === "boolean") return value ? "Yes" : "No";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value).replaceAll("-", " ");
}

function getName(row: DataRow): string {
    const fullName = [row.firstName, row.lastName].filter(Boolean).join(" ");
    return fullName || String(row.name || row.applicantName || row.title || row.id || "Record");
}

function statusClass(value: unknown) {
    const status = String(value ?? "").toLowerCase();
    if (["active", "paid", "present", "approved", "submitted", "completed"].includes(status))
        return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
    if (["pending", "draft", "late", "on-leave", "under-review", "in progress"].includes(status))
        return "bg-amber-500/10 text-amber-700 dark:text-amber-400";
    if (["inactive", "overdue", "absent", "rejected", "suspended", "cancelled"].includes(status))
        return "bg-rose-500/10 text-rose-700 dark:text-rose-400";
    return "bg-muted text-muted-foreground";
}

function MetricCard({
    label, value, detail, icon: Icon, accent = "orange",
}: {
    label: string;
    value: string;
    detail: string;
    icon: typeof Users;
    accent?: "orange" | "amber" | "neutral";
}) {
    const styles = {
        orange: "bg-[#C7653B]/10 text-[#C7653B]",
        amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        neutral: "bg-muted text-foreground",
    };

    return (
        <div className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">{label}</p>
                    <p className="mt-3 text-2xl font-bold tracking-tight text-foreground">{value}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{detail}</p>
                </div>
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-500 group-hover:rotate-12 ${styles[accent]}`}>
                    <Icon size={21} />
                </span>
            </div>
        </div>
    );
}

function DonutChart({
    title, subtitle, total, segments,
}: {
    title: string;
    subtitle: string;
    total: number;
    segments: { label: string; value: number; color: string }[];
}) {
    const safeTotal = segments.reduce((sum, item) => sum + item.value, 0);
    const radius = 62;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    return (
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="font-bold text-foreground">{title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>

            <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:justify-around">
                <div className="relative h-[178px] w-[178px] shrink-0">
                    <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90 overflow-visible">
                        <circle cx="80" cy="80" r={radius} fill="none" stroke="currentColor" strokeWidth="15" className="text-muted/70" />
                        {segments.map((segment) => {
                            const length = safeTotal > 0 ? (segment.value / safeTotal) * circumference : 0;
                            const currentOffset = offset;
                            offset += length;
                            return (
                                <circle
                                    key={segment.label}
                                    cx="80"
                                    cy="80"
                                    r={radius}
                                    fill="none"
                                    stroke={segment.color}
                                    strokeWidth="15"
                                    strokeDasharray={`${length} ${circumference - length}`}
                                    strokeDashoffset={-currentOffset}
                                    strokeLinecap="round"
                                    className="origin-center transition-all duration-1000 ease-out"
                                    style={{ animation: "cat-chart-enter 1.4s ease-out both" }}
                                />
                            );
                        })}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-extrabold text-foreground">{total.toLocaleString("en-KE")}</span>
                        <span className="mt-1 text-[11px] font-medium text-muted-foreground">Total records</span>
                    </div>
                </div>

                <div className="w-full space-y-3">
                    {segments.map((segment) => (
                        <div key={segment.label} className="flex items-center justify-between gap-3 text-sm">
                            <span className="flex items-center gap-2 text-muted-foreground">
                                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: segment.color }} />
                                {segment.label}
                            </span>
                            <span className="font-bold text-foreground">{segment.value}</span>
                        </div>
                    ))}
                    {!segments.length && <p className="text-sm text-muted-foreground">No chart data available.</p>}
                </div>
            </div>
        </div>
    );
}

function BarChart({
    title, subtitle, data,
}: {
    title: string;
    subtitle: string;
    data: { label: string; value: number }[];
}) {
    const max = Math.max(...data.map((item) => item.value), 1);

    return (
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="font-bold text-foreground">{title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
            {data.length ? (
                <div className="mt-6 space-y-5">
                    {data.map((item, index) => (
                        <div key={item.label}>
                            <div className="mb-2 flex justify-between gap-3 text-sm">
                                <span className="max-w-[75%] truncate font-medium text-foreground">{item.label}</span>
                                <span className="font-semibold text-muted-foreground">{item.value}</span>
                            </div>
                            <div className="h-3 overflow-hidden rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#A94D2D] via-[#C7653B] to-[#E58A50] transition-all duration-1000 ease-out"
                                    style={{
                                        width: `${(item.value / max) * 100}%`,
                                        animation: `cat-bar-enter 1s ease-out ${index * 100}ms both`,
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="py-12 text-center text-sm text-muted-foreground">Department data will appear here when available.</div>
            )}
        </div>
    );
}

function ProgressChart({ label, value, detail }: { label: string; value: number; detail: string }) {
    const safe = Math.max(0, Math.min(100, value));
    return (
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h3 className="font-bold text-foreground">{label}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
                </div>
                <span className="text-2xl font-extrabold text-[#C7653B]">{safe.toFixed(0)}%</span>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-muted">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-[#A94D2D] to-[#E58A50] transition-all duration-1000"
                    style={{ width: `${safe}%` }}
                />
            </div>
        </div>
    );
}

function EmptyState({ title, description }: { title: string; description: string }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-14 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C7653B]/10 text-[#C7653B]">
                <FileText size={23} />
            </div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
        </div>
    );
}

function RecordModal({
    section,
    mode,
    record,
    onClose,
    onSave,
    onDelete,
}: {
    section: AdminSection;
    mode: ModalMode;
    record: DataRow | null;
    onClose: () => void;
    onSave: (values: DataRow) => void;
    onDelete: () => void;
}) {
    const fields = fieldMap[section] ?? [];
    const initialValues = useMemo(() => {
        const values: DataRow = {};
        fields.forEach((field) => {
            const existing = record?.[field.name];
            values[field.name] = existing === undefined || existing === null
                ? (field.type === "number" ? "" : "")
                : existing;
        });
        return values;
    }, [fields, record]);

    const validationSchema = useMemo(() => {
        const shape: Record<string, Yup.AnySchema> = {};
        fields.forEach((field) => {
            let schema: Yup.AnySchema = field.type === "number"
                ? Yup.number().typeError(`${field.label} must be a number`)
                : Yup.string();

            if (field.type === "email") {
                schema = Yup.string().email("Enter a valid email address");
            }
            if (field.required) {
                schema = schema.required(`${field.label} is required`);
            }
            shape[field.name] = schema;
        });
        return Yup.object().shape(shape);
    }, [fields]);

    const formik = useFormik({
        initialValues,
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values) => onSave(values as DataRow),
    });

    const title = mode === "add"
        ? `Add ${section === "Fees & Payments" ? "Fee Record" : section === "Assignments & Results" ? "Assignment" : section.slice(0, -1)}`
        : mode === "edit"
            ? `Edit ${section === "Fees & Payments" ? "Fee Record" : section.slice(0, -1)}`
            : mode === "delete" ? "Delete Record" : "Record Details";

    const readOnly = mode === "view";

    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <div className="max-h-[92vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                    <div>
                        <h2 className="text-lg font-bold text-foreground">{title}</h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {mode === "delete" ? "This action cannot be undone." : "Complete the information below."}
                        </p>
                    </div>
                    <button onClick={onClose} className="rounded-xl p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground" aria-label="Close modal">
                        <X size={19} />
                    </button>
                </div>

                {mode === "delete" ? (
                    <div className="p-6">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600">
                            <Trash2 size={26} />
                        </div>
                        <h3 className="mt-5 text-lg font-bold text-foreground">Are you sure you want to delete this record?</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            You are about to delete <strong className="text-foreground">{record ? getName(record) : "this record"}</strong>.
                            This change will be saved to the local demo data.
                        </p>
                        <div className="mt-7 flex justify-end gap-3">
                            <button onClick={onClose} className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted">Cancel</button>
                            <button onClick={onDelete} className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700">
                                <Trash2 size={16} /> Delete Record
                            </button>
                        </div>
                    </div>
                ) : readOnly ? (
                    <div className="max-h-[65vh] space-y-4 overflow-y-auto p-5 sm:p-6">
                        <div className="space-y-3">
                            {fields.map((field, index) => (
                                <div
                                    key={field.name}
                                    className="group rounded-2xl border border-border/70 bg-card p-4 transition-all duration-200 hover:border-[#C7653B]/40 hover:bg-muted/30"
                                >
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                                        <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                                            {field.label}
                                        </span>

                                        <span className="break-words text-sm font-semibold leading-relaxed text-foreground sm:max-w-[65%] sm:text-right">
                                            {displayValue(record?.[field.name])}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={onClose}
                                className="w-full rounded-xl border border-border bg-background px-6 py-2.5 text-sm font-semibold text-foreground transition-all duration-200 hover:bg-muted sm:w-auto"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={onClose}
                                className="w-full rounded-xl bg-[#C7653B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#C7653B]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#AD512F] hover:shadow-md sm:w-auto"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={formik.handleSubmit}>
                        <div className="grid max-h-[65vh] gap-4 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">
                            {fields.map((field) => {
                                const error = formik.touched[field.name] && formik.errors[field.name];
                                const common = {
                                    id: field.name,
                                    name: field.name,
                                    value: String(formik.values[field.name] ?? ""),
                                    onChange: formik.handleChange,
                                    onBlur: formik.handleBlur,
                                    disabled: readOnly,
                                    className: `w-full rounded-xl border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#C7653B] focus:ring-2 focus:ring-[#C7653B]/15 ${error ? "border-rose-500" : "border-border"}`,
                                };

                                return (
                                    <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                                        <label htmlFor={field.name} className="mb-1.5 block text-xs font-semibold text-foreground">
                                            {field.label}{field.required && <span className="ml-1 text-rose-500">*</span>}
                                        </label>
                                        {field.type === "textarea" ? (
                                            <textarea {...common} rows={4} placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`} />
                                        ) : field.type === "select" ? (
                                            <select {...common}>
                                                <option value="">Select {field.label}</option>
                                                {(field.options ?? []).map((option) => <option key={option} value={option}>{option.replaceAll("-", " ")}</option>)}
                                            </select>
                                        ) : (
                                            <input {...common} type={field.type || "text"} placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`} />
                                        )}
                                        {error && <p className="mt-1 text-xs text-rose-500">{String(error)}</p>}
                                    </div>
                                );
                            })}
                        </div>
                        <div className="flex flex-wrap justify-end gap-3 border-t border-border px-5 py-4 sm:px-6">
                            <button type="button" onClick={onClose} className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted">Cancel</button>
                            <button type="submit" disabled={formik.isSubmitting} className="inline-flex items-center gap-2 rounded-xl bg-[#C7653B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#AD512F] disabled:opacity-50">
                                <CheckCircle2 size={16} /> {mode === "add" ? "Create Record" : "Save Changes"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default function AdminWorkspace() {
    const router = useRouter();

    const [section, setSection] = useState<AdminSection>("Overview");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [sessionName, setSessionName] = useState("Administrator");
    const [students, setStudents] = useState<Student[]>([]);
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [courses, setCourses] = useState<Course[]>([]);
    const [departments, setDepartments] = useState<Department[]>([]);
    const [applications, setApplications] = useState<DataRow[]>([]);
    const [attendance, setAttendance] = useState<DataRow[]>([]);
    const [assignments, setAssignments] = useState<DataRow[]>([]);
    const [fees, setFees] = useState<DataRow[]>([]);
    const [announcements, setAnnouncements] = useState<DataRow[]>([]);
    const [timetable, setTimetable] = useState<DataRow[]>([]);
    const [modalMode, setModalMode] = useState<ModalMode | null>(null);
    const [selectedRecord, setSelectedRecord] = useState<DataRow | null>(null);
    const [selectedIndex, setSelectedIndex] = useState<number>(-1);
    const [notice, setNotice] = useState("");
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const session = getCurrentSession();

        if (!session) {
            router.replace("/admin/login");
            return;
        }

        if (session.role !== "admin") {
            router.replace(session.role === "student" ? "/student" : "/staff");
            return;
        }

        setSessionName(session.name || "Administrator");
        setStudents(readLocal<Student[]>(STORAGE_KEYS.STUDENTS, []));
        setStaff(readLocal<StaffMember[]>(STORAGE_KEYS.STAFF, []));
        setCourses(readLocal<Course[]>(STORAGE_KEYS.COURSES, []));
        setDepartments(readLocal<Department[]>(STORAGE_KEYS.DEPARTMENTS, []));
        setApplications(readLocal<DataRow[]>(STORAGE_KEYS.APPLICATIONS, []));
        setAttendance(readLocal<DataRow[]>(STORAGE_KEYS.ATTENDANCE, []));
        setAssignments(readLocal<DataRow[]>(STORAGE_KEYS.ASSIGNMENTS, []));
        setFees(readLocal<DataRow[]>(STORAGE_KEYS.FEES, []));
        setAnnouncements(readLocal<DataRow[]>(STORAGE_KEYS.ANNOUNCEMENTS, []));
        setTimetable(readLocal<DataRow[]>(STORAGE_KEYS.TIMETABLE, []));
        setReady(true);
    }, [router]);

    const activeStudents = students.filter((item) => item.status === "active").length;
    const activeStaff = staff.filter((item) => item.status === "active").length;
    const activeCourses = courses.filter((item) => item.status === "active").length;

    const pendingApplications = applications.filter((item) =>
        ["pending", "submitted", "under-review"].includes(String(item.status ?? "").toLowerCase())
    ).length;

    const totalFees = fees.reduce((sum, item) => {
        const amount = Number(item.amount ?? item.totalAmount ?? 0);
        return sum + (Number.isFinite(amount) ? amount : 0);
    }, 0);

    const paidFees = fees.reduce((sum, item) => {
        const amount = Number(item.amount ?? item.totalAmount ?? 0);
        return sum + (String(item.status).toLowerCase() === "paid" ? amount : 0);
    }, 0);

    const pendingFees = Math.max(0, totalFees - paidFees);
    const collectionRate = totalFees > 0 ? (paidFees / totalFees) * 100 : 0;

    const attendancePresent = attendance.filter((item) =>
        item.status === "present" || item.status === "late"
    ).length;

    const attendanceRate = attendance.length
        ? (attendancePresent / attendance.length) * 100
        : 0;

    const departmentStats = useMemo(() => departments.map((department) => ({
        label: department.name,
        value: students.filter((student) => student.departmentId === department.id).length,
    })).sort((a, b) => b.value - a.value).slice(0, 6), [departments, students]);

    const datasets: Partial<Record<AdminSection, DataRow[]>> = {
        Students: students as unknown as DataRow[],
        Staff: staff as unknown as DataRow[],
        Courses: courses as unknown as DataRow[],
        Departments: departments as unknown as DataRow[],
        Admissions: applications,
        Attendance: attendance,
        Timetable: timetable,
        "Assignments & Results": assignments,
        "Fees & Payments": fees,
        Announcements: announcements,
    };

    const visibleRows = useMemo(() => {
        const rows = datasets[section] ?? [];
        const query = search.trim().toLowerCase();

        if (!query) return rows;

        return rows.filter((row) =>
            Object.values(row).some((value) => String(value ?? "").toLowerCase().includes(query))
        );
    }, [section, search, students, staff, courses, departments, applications, attendance, timetable, assignments, fees, announcements]);

    const setDataset = (target: AdminSection, rows: DataRow[]) => {
        const key = storageMap[target];
        if (!key) return;

        writeLocal(key, rows);

        switch (target) {
            case "Students":
                setStudents(rows as unknown as Student[]);
                break;
            case "Staff":
                setStaff(rows as unknown as StaffMember[]);
                break;
            case "Courses":
                setCourses(rows as unknown as Course[]);
                break;
            case "Departments":
                setDepartments(rows as unknown as Department[]);
                break;
            case "Admissions":
                setApplications(rows);
                break;
            case "Attendance":
                setAttendance(rows);
                break;
            case "Timetable":
                setTimetable(rows);
                break;
            case "Assignments & Results":
                setAssignments(rows);
                break;
            case "Fees & Payments":
                setFees(rows);
                break;
            case "Announcements":
                setAnnouncements(rows);
                break;
            default:
                break;
        }
    };

    const closeModal = () => {
        setModalMode(null);
        setSelectedRecord(null);
        setSelectedIndex(-1);
    };

    const openAdd = () => {
        setSelectedRecord(null);
        setSelectedIndex(-1);
        setModalMode("add");
    };

    const openRecord = (row: DataRow, index: number, mode: ModalMode) => {
        setSelectedRecord(row);
        setSelectedIndex(index);
        setModalMode(mode);
    };

    const saveRecord = (values: DataRow) => {
        const current = [...(datasets[section] ?? [])];
        const existing = selectedRecord ?? {};

        const record: DataRow = {
            ...existing,
            ...values,
            id: existing.id || `${section.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
        };

        if (section === "Students") {
            record.status = values.status || "active";
            record.yearOfStudy = Number(values.yearOfStudy || 1);
        }

        if (section === "Staff") {
            record.status = values.status || "active";
        }

        if (section === "Courses") {
            record.tuitionFee = Number(values.tuitionFee || 0);
            record.currency = "KES";
            record.studyModes = existing.studyModes || ["full-time"];
            record.featured = existing.featured || false;
            record.image = existing.image || "";
            record.slug = values.slug || String(values.name || "").toLowerCase().replaceAll(/\s+/g, "-");
        }

        if (section === "Fees & Payments" || section === "Assignments & Results") {
            if (values.amount !== undefined) record.amount = Number(values.amount || 0);
            if (values.score !== undefined) record.score = Number(values.score || 0);
            if (values.maxScore !== undefined) record.maxScore = Number(values.maxScore || 0);
        }

        if (modalMode === "edit" && selectedIndex >= 0) {
            current[selectedIndex] = record;
            setDataset(section, current);
            setNotice("Record updated successfully.");
        } else {
            setDataset(section, [...current, record]);
            setNotice("Record created successfully.");
        }

        closeModal();
    };

    const deleteRecord = () => {
        if (selectedIndex < 0) return;
        const current = [...(datasets[section] ?? [])];
        current.splice(selectedIndex, 1);
        setDataset(section, current);
        setNotice("Record deleted successfully.");
        closeModal();
    };

    const handleLogout = () => {
        logoutDemoUser();
        router.replace("/admin/login");
    };

    const handleExport = () => {
        if (!visibleRows.length) {
            setNotice("There are no records available to export.");
            return;
        }

        const headers = Array.from(new Set(visibleRows.flatMap((row) => Object.keys(row))));
        const csv = [
            headers.join(","),
            ...visibleRows.map((row) => headers.map((key) => {
                const value = String(row[key] ?? "").replaceAll('"', '""');
                return `"${value}"`;
            }).join(",")),
        ].join("\n");

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `cat-${section.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}.csv`;
        anchor.click();
        URL.revokeObjectURL(url);
        setNotice("Your CSV export is ready.");
    };

    const selectSection = (next: AdminSection) => {
        setSection(next);
        setSearch("");
        setSidebarOpen(false);
        setNotice("");
    };

    const renderOverview = () => {
        const studentSegments = [
            { label: "Active", value: activeStudents, color: "#C7653B" },
            { label: "Inactive", value: students.filter((item) => item.status === "inactive").length, color: "#E5A15F" },
            { label: "Graduated", value: students.filter((item) => item.status === "graduated").length, color: "#A94D2D" },
            { label: "Suspended", value: students.filter((item) => item.status === "suspended").length, color: "#9A8A7C" },
        ];

        const staffSegments = [
            { label: "Active", value: activeStaff, color: "#C7653B" },
            { label: "Inactive", value: staff.filter((item) => item.status === "inactive").length, color: "#E5A15F" },
            { label: "On leave", value: staff.filter((item) => item.status === "on-leave").length, color: "#A94D2D" },
        ];

        const recentStudents = [...students].slice(-5).reverse();

        return (
            <div className="space-y-6">
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#A94D2D] via-[#C7653B] to-[#E58A50] p-6 text-white shadow-xl sm:p-8">
                    <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
                    <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="relative z-10 max-w-2xl">
                        <p className="text-xs font-semibold tracking-[0.18em] text-white/75">ADMINISTRATOR WORKSPACE</p>
                        <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                            Welcome back, {sessionName.split(" ")[0]}!
                        </h2>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">
                            Your institutional overview is ready. Monitor academic operations,
                            student records and financial activity from one central workspace.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <button onClick={() => selectSection("Students")} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#A94D2D] transition hover:bg-orange-50">
                                <Users size={16} /> Manage Students
                            </button>
                            <button onClick={() => selectSection("Admissions")} className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20">
                                <ClipboardList size={16} /> Review Applications
                            </button>
                        </div>
                    </div>
                </section>

                <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                    <MetricCard label="Total Students" value={students.length.toLocaleString("en-KE")} detail={`${activeStudents} active students`} icon={GraduationCap} />
                    <MetricCard label="Staff Members" value={staff.length.toLocaleString("en-KE")} detail={`${activeStaff} active staff members`} icon={Users} />
                    <MetricCard label="Active Courses" value={activeCourses.toLocaleString("en-KE")} detail={`${departments.length} academic departments`} icon={BookOpen} accent="amber" />
                    <MetricCard label="Pending Applications" value={pendingApplications.toLocaleString("en-KE")} detail="Awaiting admission review" icon={ClipboardList} accent="neutral" />
                </div>

                <div className="grid gap-5 xl:grid-cols-2">
                    <DonutChart
                        title="Student Status Distribution"
                        subtitle="Current student records by academic status"
                        total={students.length}
                        segments={studentSegments}
                    />
                    <DonutChart
                        title="Staff Status Distribution"
                        subtitle="Current staff records by employment status"
                        total={staff.length}
                        segments={staffSegments}
                    />
                </div>

                <div className="grid gap-5 xl:grid-cols-3">
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm xl:col-span-2">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <h3 className="font-bold text-foreground">Financial Overview</h3>
                                <p className="mt-1 text-xs text-muted-foreground">Fee collection based on stored fee records</p>
                            </div>
                            <CircleDollarSign className="text-[#C7653B]" size={22} />
                        </div>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl bg-muted/40 p-4">
                                <p className="text-xs font-medium text-muted-foreground">Total Fee Records</p>
                                <p className="mt-2 text-2xl font-bold text-foreground">{formatKES(totalFees)}</p>
                            </div>
                            <div className="rounded-xl bg-muted/40 p-4">
                                <p className="text-xs font-medium text-muted-foreground">Collected Fees</p>
                                <p className="mt-2 text-2xl font-bold text-foreground">{formatKES(paidFees)}</p>
                            </div>
                            <div className="rounded-xl bg-muted/40 p-4">
                                <p className="text-xs font-medium text-muted-foreground">Outstanding Fees</p>
                                <p className="mt-2 text-2xl font-bold text-foreground">{formatKES(pendingFees)}</p>
                            </div>
                            <div className="rounded-xl bg-muted/40 p-4">
                                <p className="text-xs font-medium text-muted-foreground">Payment Records</p>
                                <p className="mt-2 text-2xl font-bold text-foreground">{fees.length.toLocaleString("en-KE")}</p>
                            </div>
                        </div>
                        <div className="mt-6">
                            <ProgressChart label="Fee Collection Rate" value={collectionRate} detail="Paid fee amount compared with total fee records" />
                        </div>
                    </div>

                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                        <h3 className="font-bold text-foreground">Quick Actions</h3>
                        <p className="mt-1 text-xs text-muted-foreground">Open a management section</p>
                        <div className="mt-4 space-y-2">
                            {[
                                { label: "Add Student", icon: GraduationCap, target: "Students" as AdminSection },
                                { label: "Add Staff Member", icon: Users, target: "Staff" as AdminSection },
                                { label: "Add Course", icon: BookOpen, target: "Courses" as AdminSection },
                                { label: "Review Admissions", icon: ClipboardList, target: "Admissions" as AdminSection },
                                { label: "Manage Announcements", icon: Megaphone, target: "Announcements" as AdminSection },
                            ].map((item) => (
                                <button
                                    key={item.label}
                                    onClick={() => {
                                        selectSection(item.target);
                                        setTimeout(() => {
                                            setSelectedRecord(null);
                                            setSelectedIndex(-1);
                                            setModalMode("add");
                                        }, 0);
                                    }}
                                    className="flex w-full items-center justify-between rounded-xl border border-border px-3 py-3 text-left text-sm font-medium text-foreground transition hover:border-[#C7653B]/40 hover:bg-[#C7653B]/5"
                                >
                                    <span className="flex items-center gap-3"><item.icon size={17} className="text-[#C7653B]" />{item.label}</span>
                                    <ChevronRight size={16} className="text-muted-foreground" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid gap-5 xl:grid-cols-2">
                    <BarChart
                        title="Student Enrolment by Department"
                        subtitle="Number of students in each department"
                        data={departmentStats}
                    />
                    <div className="space-y-5">
                        <ProgressChart label="Attendance Rate" value={attendanceRate} detail={`${attendancePresent} present or late out of ${attendance.length} attendance records`} />
                        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                            <h3 className="font-bold text-foreground">Academic Activity</h3>
                            <p className="mt-1 text-xs text-muted-foreground">Records currently available in the workspace</p>
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                {[
                                    { label: "Attendance", value: attendance.length, icon: CalendarDays },
                                    { label: "Assignments", value: assignments.length, icon: BookMarked },
                                    { label: "Announcements", value: announcements.length, icon: Megaphone },
                                    { label: "Timetable Entries", value: timetable.length, icon: Clock3 },
                                ].map((item) => (
                                    <div key={item.label} className="rounded-xl bg-muted/40 p-3">
                                        <item.icon size={18} className="text-[#C7653B]" />
                                        <p className="mt-3 text-xl font-bold text-foreground">{item.value}</p>
                                        <p className="mt-1 text-xs text-muted-foreground">{item.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-foreground">Recently Added Students</h3>
                            <p className="mt-1 text-xs text-muted-foreground">Latest student records in the local database</p>
                        </div>
                        <button onClick={() => selectSection("Students")} className="text-xs font-semibold text-[#C7653B] hover:underline">View All</button>
                    </div>
                    <div className="mt-4 space-y-3">
                        {recentStudents.length ? recentStudents.map((student) => (
                            <div key={student.id} className="flex items-center gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C7653B]/10 text-sm font-bold text-[#C7653B]">
                                    {(student.firstName?.[0] || "S") + (student.lastName?.[0] || "")}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-foreground">{getName(student as unknown as DataRow)}</p>
                                    <p className="truncate text-xs text-muted-foreground">{student.admissionNumber} · {student.email}</p>
                                </div>
                                <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${statusClass(student.status)}`}>{student.status}</span>
                            </div>
                        )) : <p className="py-8 text-center text-sm text-muted-foreground">No student records are available yet.</p>}
                    </div>
                </div>
            </div>
        );
    };

    const renderDataSection = () => {
        const rows = visibleRows;
        const fields = fieldMap[section] ?? [];
        const hidden = ["password", "profileImage", "avatar", "submission"];
        const preferred = [
            "firstName", "applicantName", "name", "title", "admissionNumber",
            "employeeNumber", "code", "email", "phone", "courseId",
            "departmentId", "role", "designation", "amount", "dueDate",
            "date", "status",
        ];

        const keys = rows.length
            ? Array.from(new Set(rows.flatMap((row) => Object.keys(row))))
                .filter((key) => !hidden.includes(key))
                .sort((a, b) => {
                    const ai = preferred.indexOf(a);
                    const bi = preferred.indexOf(b);
                    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
                }).slice(0, 7)
            : fields.slice(0, 5).map((field) => field.name);

        return (
            <div className="space-y-5">
                <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h3 className="font-bold text-foreground">{section} Records</h3>
                        <p className="mt-1 text-xs text-muted-foreground">{rows.length} record{rows.length === 1 ? "" : "s"} available</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <div className="relative min-w-[190px] flex-1 sm:flex-none">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder={`Search ${section.toLowerCase()}...`}
                                className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#C7653B] focus:ring-2 focus:ring-[#C7653B]/15"
                            />
                        </div>
                        <button onClick={handleExport} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border px-3 text-sm font-semibold text-foreground transition hover:bg-muted">
                            <Download size={16} /> Export
                        </button>
                        {fieldMap[section] && (
                            <button onClick={openAdd} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#C7653B] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#AD512F]">
                                <Plus size={17} /> Add New
                            </button>
                        )}
                    </div>
                </div>

                {rows.length ? (
                    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[850px] text-left text-sm">
                                <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                                    <tr>
                                        {keys.map((key) => (
                                            <th key={key} className="whitespace-nowrap px-5 py-4 font-semibold">
                                                {key.replaceAll(/([A-Z])/g, " $1")}
                                            </th>
                                        ))}
                                        <th className="px-5 py-4 text-right font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {rows.map((row, index) => (
                                        <tr key={String(row.id ?? index)} className="transition hover:bg-muted/30">
                                            {keys.map((key) => (
                                                <td key={key} className="max-w-[240px] px-5 py-4 text-foreground">
                                                    {key === "status" ? (
                                                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClass(row[key])}`}>
                                                            {displayValue(row[key])}
                                                        </span>
                                                    ) : (
                                                        <span className="block truncate">
                                                            {key === "firstName" ? getName(row) : key === "lastName" ? "" : displayValue(row[key])}
                                                        </span>
                                                    )}
                                                </td>
                                            ))}
                                            <td className="px-5 py-3">
                                                <div className="flex justify-end gap-1">
                                                    <button onClick={() => openRecord(row, index, "view")} title="View record" className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"><Eye size={16} /></button>
                                                    <button onClick={() => openRecord(row, index, "edit")} title="Edit record" className="rounded-lg p-2 text-[#C7653B] hover:bg-[#C7653B]/10"><Pencil size={16} /></button>
                                                    <button onClick={() => openRecord(row, index, "delete")} title="Delete record" className="rounded-lg p-2 text-rose-600 hover:bg-rose-500/10"><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <EmptyState
                        title={search ? "No Matching Records" : `No ${section} Found`}
                        description={search ? "Try a different search term." : `There are no ${section.toLowerCase()} records yet. Use the Add New button to create the first record.`}
                    />
                )}
            </div>
        );
    };

    const renderStaticSection = () => {
        if (section === "Website Content") {
            return (
                <div className="grid gap-4 md:grid-cols-2">
                    {[
                        { title: "Homepage Content", description: "Review and manage the public homepage sections and introductory content.", icon: Globe },
                        { title: "About the College", description: "Review the institutional profile and about-page information.", icon: Building2 },
                        { title: "Programmes Display", description: "Review how academic programmes are presented on the public website.", icon: BookOpen },
                        { title: "Contact Information", description: "Review college contact information displayed on the public website.", icon: MessageSquare },
                    ].map((item) => (
                        <div key={item.title} className="rounded-2xl border border-border bg-card p-5">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C7653B]/10 text-[#C7653B]"><item.icon size={21} /></span>
                            <h3 className="mt-4 font-bold text-foreground">{item.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                            <span className="mt-4 inline-flex rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">Demo Preview</span>
                        </div>
                    ))}
                </div>
            );
        }

        return (
            <div className="grid gap-5 xl:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C7653B]/10 text-[#C7653B]"><ShieldCheck size={20} /></span>
                        <div>
                            <h3 className="font-bold text-foreground">Administrator Account</h3>
                            <p className="text-xs text-muted-foreground">Current signed-in account</p>
                        </div>
                    </div>
                    <div className="mt-5 space-y-3 text-sm">
                        <div className="flex justify-between gap-3 border-b border-border pb-3"><span className="text-muted-foreground">Name</span><span className="font-medium text-foreground">{sessionName}</span></div>
                        <div className="flex justify-between gap-3 border-b border-border pb-3"><span className="text-muted-foreground">Access Level</span><span className="font-medium text-foreground">Administrator</span></div>
                        <div className="flex justify-between gap-3"><span className="text-muted-foreground">Workspace</span><span className="font-medium text-foreground">CAT Admin</span></div>
                    </div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C7653B]/10 text-[#C7653B]"><SlidersHorizontal size={20} /></span>
                        <div>
                            <h3 className="font-bold text-foreground">Demo Environment</h3>
                            <p className="text-xs text-muted-foreground">Local browser storage</p>
                        </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                        This prototype stores its demo records in this browser. No live college server,
                        payment gateway or external database is connected.
                    </p>
                    <div className="mt-4 rounded-xl bg-muted/50 p-3 text-xs text-muted-foreground">
                        Currency: KES · Time Zone: Africa/Nairobi · Mode: Local Demo
                    </div>
                </div>
            </div>
        );
    };

    if (!ready) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#C7653B]/20 border-t-[#C7653B]" />
                    <p className="text-sm font-medium text-muted-foreground">Loading Admin Workspace...</p>
                </div>
            </div>
        );
    }

    const groupedNavigation = ["MAIN MENU", "ACADEMICS", "FINANCE", "COMMUNICATION", "MANAGEMENT"];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <style jsx global>{`
        @keyframes cat-chart-enter {
          from { opacity: .25; stroke-dashoffset: 390; }
          to { opacity: 1; }
        }
        @keyframes cat-bar-enter {
          from { width: 0; }
          to { width: var(--bar-width); }
        }
      `}</style>

            {sidebarOpen && (
                <button
                    aria-label="Close sidebar"
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 flex w-[278px] flex-col border-r border-border bg-card transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex h-[82px] items-center justify-between border-b border-border px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A94D2D] to-[#E58A50] text-white shadow-md shadow-[#C7653B]/20">
                            <GraduationCap size={25} />
                        </div>
                        <div>
                            <p className="text-base font-extrabold tracking-tight text-foreground">CAT <span className="text-[#C7653B]">ADMIN</span></p>
                            <p className="text-[10px] font-semibold tracking-[0.16em] text-muted-foreground">CONTROL CENTRE</p>
                        </div>
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden" aria-label="Close navigation">
                        <X size={18} />
                    </button>
                </div>

                <div className="border-b border-border px-5 py-4">
                    <div className="flex items-center gap-3 rounded-xl bg-[#C7653B]/[0.07] p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C7653B] text-sm font-bold text-white">
                            {sessionName.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-foreground">{sessionName}</p>
                            <p className="text-xs text-muted-foreground">System Administrator</p>
                        </div>
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-5">
                    {groupedNavigation.map((group) => {
                        const items = navigation.filter((item) => item.group === group);
                        if (!items.length) return null;

                        return (
                            <div key={group} className="mb-6">
                                <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.16em] text-muted-foreground">{group}</p>
                                <div className="space-y-1">
                                    {items.map((item) => {
                                        const Icon = item.icon;
                                        const active = section === item.label;

                                        return (
                                            <button
                                                key={item.label}
                                                onClick={() => selectSection(item.label)}
                                                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition ${active ? "bg-[#C7653B] text-white shadow-md shadow-[#C7653B]/20" : "text-muted-foreground hover:bg-[#C7653B]/[0.08] hover:text-[#C7653B]"}`}
                                            >
                                                <Icon size={17} />
                                                <span className="flex-1">{item.label}</span>
                                                {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </nav>

                <div className="border-t border-border p-4">
                    <div className="mb-3 rounded-xl bg-muted/50 p-3">
                        <p className="text-xs font-semibold text-foreground">CAT Administration</p>
                        <p className="mt-1 text-[11px] text-muted-foreground">Local Prototype Workspace</p>
                    </div>
                    <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground transition hover:bg-rose-500/10 hover:text-rose-600">
                        <LogOut size={17} /> Sign Out
                    </button>
                </div>
            </aside>

            <div className="min-h-screen lg:pl-[278px]">
                <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-border bg-card/90 px-4 backdrop-blur-xl sm:px-7">
                    <div className="flex min-w-0 items-center gap-3">
                        <button onClick={() => setSidebarOpen(true)} className="rounded-xl border border-border p-2 text-foreground hover:bg-muted lg:hidden" aria-label="Open navigation">
                            <Menu size={19} />
                        </button>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-foreground sm:text-base">{section}</p>
                            <p className="hidden truncate text-xs text-muted-foreground sm:block">College of Advanced Technology / {section}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="hidden items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 xl:flex">
                            <Search size={15} className="text-muted-foreground" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search current section..."
                                className="w-40 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
                            />
                        </div>
                        <ThemeToggle />
                        <button
                            onClick={() => selectSection("Announcements")}
                            aria-label="Open announcements"
                            className="relative rounded-xl border border-border p-2.5 text-muted-foreground transition hover:bg-muted hover:text-[#C7653B]"
                        >
                            <Bell size={18} />
                            {pendingApplications > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C7653B] ring-2 ring-card" />}
                        </button>
                        <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#C7653B] text-xs font-bold text-white sm:flex">
                            {sessionName.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-7 lg:px-8 lg:py-8">
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#C7653B]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#C7653B]" /> ADMINISTRATION
                            </div>
                            <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-[28px]">{section}</h1>
                            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{descriptions[section]}</p>
                        </div>
                        {section !== "Overview" && fieldMap[section] && (
                            <button onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-[#C7653B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#AD512F]">
                                <Plus size={17} /> Add New
                            </button>
                        )}
                    </div>

                    {notice && (
                        <div className="mb-5 flex items-center justify-between rounded-xl border border-[#C7653B]/20 bg-[#C7653B]/10 px-4 py-3 text-sm text-foreground">
                            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#C7653B]" />{notice}</span>
                            <button onClick={() => setNotice("")} aria-label="Dismiss notification"><X size={16} /></button>
                        </div>
                    )}

                    {section === "Overview"
                        ? renderOverview()
                        : section === "Website Content" || section === "Settings"
                            ? renderStaticSection()
                            : renderDataSection()}

                    <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row">
                        <span>© 2026 College of Advanced Technology · Admin Workspace</span>
                        <span>Local Demo Environment · KES · Africa/Nairobi</span>
                    </footer>
                </main>
            </div>

            {modalMode && (
                <RecordModal
                    section={section}
                    mode={modalMode}
                    record={selectedRecord}
                    onClose={closeModal}
                    onSave={saveRecord}
                    onDelete={deleteRecord}
                />
            )}
        </div>
    );
}
