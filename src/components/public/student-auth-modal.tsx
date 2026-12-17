
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, GraduationCap, LockKeyhole, Mail, UserRound, X } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import type { DemoUser } from "@/types/auth";
import { STORAGE_KEYS } from "@/lib/storage/storage-keys";
import {
    getStorageItem,
    setStorageItem,
} from "@/lib/storage/local-storage";
import { loginDemoUser } from "@/lib/auth/demo-auth";

type AuthMode = "login" | "signup";

interface StudentAuthModalProps {
    open: boolean;
    onClose: () => void;
}

interface AuthValues {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const initialValues: AuthValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
};

const loginSchema = Yup.object({
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email is required."),
    password: Yup.string()
        .required("Password is required."),
});

const signupSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(2, "Name must contain at least 2 characters.")
        .required("Full name is required."),
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email is required."),
    password: Yup.string()
        .min(8, "Password must be at least 8 characters.")
        .required("Password is required."),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match.")
        .required("Please confirm your password."),
});

export default function StudentAuthModal({
    open,
    onClose,
}: StudentAuthModalProps) {
    const router = useRouter();
    const [mode, setMode] = useState<AuthMode>("login");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    useEffect(() => {
        if (!open) {
            setMode("login");
            setShowPassword(false);
            setShowConfirmPassword(false);
        }
    }, [open]);

    const handleSubmit = (values: AuthValues) => {
        const email = values.email.trim().toLowerCase();
        const users = getStorageItem<DemoUser[]>(
            STORAGE_KEYS.USERS,
            [],
        );

        if (mode === "signup") {
            const alreadyExists = users.some(
                (user) => user.email.trim().toLowerCase() === email,
            );

            if (alreadyExists) {
                toast.error("An account with this email already exists.");
                return;
            }

            const newUser: DemoUser = {
                id:
                    typeof crypto !== "undefined" &&
                        typeof crypto.randomUUID === "function"
                        ? crypto.randomUUID()
                        : `student-${Date.now()}`,
                name: values.name.trim(),
                email,
                password: values.password,
                role: "student",
                isActive: true,
            };

            const saved = setStorageItem(STORAGE_KEYS.USERS, [
                ...users,
                newUser,
            ]);

            if (!saved) {
                toast.error("Unable to create your account. Please try again.");
                return;
            }

            const loginResult = loginDemoUser({
                email,
                password: values.password,
            });

            if (!loginResult.success) {
                toast.error(loginResult.message);
                return;
            }

            toast.success("Your student demo account has been created!");
            onClose();
            router.push("/student");
            return;
        }

        const account = users.find(
            (user) => user.email.trim().toLowerCase() === email,
        );

        if (!account || account.role !== "student") {
            toast.error("No student account found with these credentials.");
            return;
        }

        if (!account.isActive) {
            toast.error("This student account is currently inactive.");
            return;
        }

        const loginResult = loginDemoUser({
            email,
            password: values.password,
        });

        if (!loginResult.success) {
            toast.error(loginResult.message);
            return;
        }

        toast.success("Welcome back!");
        onClose();
        router.push("/student");
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-md sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="student-auth-title"
                        className="relative my-auto grid w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl md:grid-cols-2"
                        initial={{ opacity: 0, y: 35, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 25, scale: 0.97 }}
                        transition={{ duration: 0.3 }}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close student login"
                            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/90 text-foreground transition hover:bg-primary hover:text-white"
                        >
                            <X size={19} />
                        </button>


                        <div
                            className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-cover bg-center p-9 text-white md:flex"
                            style={{
                                backgroundImage:
                                    "linear-gradient(180deg, rgba(8,18,34,.45), rgba(8,18,34,.96)), url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=90')",
                            }}
                        >
                            {/* Animated background overlay */}
                            <motion.div
                                className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full border border-cyan-300/20"
                                animate={{
                                    x: [0, -25, 0],
                                    y: [0, 35, 0],
                                    rotate: [0, 90, 180],
                                }}
                                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                            />

                            <motion.div
                                className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full border border-blue-300/20"
                                animate={{
                                    x: [0, 35, 0],
                                    y: [0, -30, 0],
                                    scale: [1, 1.15, 1],
                                }}
                                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                            />

                            <motion.div
                                className="pointer-events-none absolute right-12 top-1/3 h-40 w-40 rounded-full bg-cyan-400/15 blur-[70px]"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.3, 0.8, 0.3],
                                }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            />

                            <motion.div
                                className="pointer-events-none absolute bottom-1/4 left-10 h-36 w-36 rounded-full bg-blue-500/20 blur-[65px]"
                                animate={{
                                    x: [0, 30, 0],
                                    y: [0, -25, 0],
                                }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            />

                            {/* Floating academic elements */}
                            <motion.div
                                className="pointer-events-none absolute right-12 top-36 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-200 backdrop-blur-lg"
                                animate={{ y: [0, -15, 0], rotate: [0, 8, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <GraduationCap size={28} />
                            </motion.div>

                            <motion.div
                                className="pointer-events-none absolute bottom-44 right-12 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-amber-200 backdrop-blur-lg"
                                animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <LockKeyhole size={22} />
                            </motion.div>

                            {/* Branding */}
                            <div className="relative z-10 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md">
                                    <GraduationCap size={28} />
                                </div>

                                <div>
                                    <p className="font-bold tracking-wide">CAT KENYA</p>
                                    <p className="text-xs text-white/70">
                                        College of Advanced Technology
                                    </p>
                                </div>
                            </div>

                            {/* Main content */}
                            <div className="relative z-10">
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
                                    Your journey starts here
                                </p>

                                <h2 className="text-4xl font-bold leading-tight">
                                    Learn Today.
                                    <br />
                                    Lead Tomorrow.
                                </h2>

                                <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
                                    Access your student space, stay connected with your
                                    learning journey and take your next step with confidence.
                                </p>

                                {/* Demo credentials */}
                                <div className="mt-7 max-w-sm rounded-2xl border border-cyan-200/25 bg-slate-950/55 p-5 shadow-2xl backdrop-blur-xl">
                                    <div className="mb-4 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">
                                                Demo Access
                                            </p>
                                            <h3 className="mt-1 text-lg font-bold text-white">
                                                Student Login
                                            </h3>
                                        </div>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/15 text-cyan-200">
                                            <GraduationCap size={22} />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-white/50">
                                                Email address
                                            </p>
                                            <p className="break-all rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-medium text-white">
                                                brian.student@cat.demo
                                            </p>
                                        </div>

                                        <div>
                                            <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-white/50">
                                                Password
                                            </p>
                                            <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-medium tracking-wider text-white">
                                                CatDemo@2026
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-3 text-[11px] leading-5 text-cyan-100/70">
                                        Use these credentials to explore the student demo portal.
                                    </p>
                                </div>
                            </div>

                            {/* Footer */}
                            <p className="relative z-10 text-xs text-white/60">
                                College of Advanced Technology · Kenya
                            </p>
                        </div>

                        <div className="flex items-center px-6 py-10 sm:px-10 md:py-12">
                            <div className="w-full">
                                <div className="mb-7">
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <GraduationCap size={26} />
                                    </div>

                                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
                                        Student Portal
                                    </p>

                                    <h2
                                        id="student-auth-title"
                                        className="mt-2 text-3xl font-bold text-foreground"
                                    >
                                        {mode === "login" ? "Welcome back" : "Create account"}
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-muted">
                                        {mode === "login"
                                            ? "Sign in to continue to your student dashboard."
                                            : "Create your student demo account to get started."}
                                    </p>
                                </div>

                                <div className="mb-7 grid grid-cols-2 rounded-xl bg-surface-card p-1">
                                    <button
                                        type="button"
                                        onClick={() => setMode("login")}
                                        className={`rounded-lg py-3 text-sm font-semibold transition ${mode === "login"
                                            ? "bg-primary text-white shadow-lg"
                                            : "text-muted hover:text-foreground"
                                            }`}
                                    >
                                        Login
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setMode("signup")}
                                        className={`rounded-lg py-3 text-sm font-semibold transition ${mode === "signup"
                                            ? "bg-primary text-white shadow-lg"
                                            : "text-muted hover:text-foreground"
                                            }`}
                                    >
                                        Sign Up
                                    </button>
                                </div>

                                <Formik
                                    key={mode}
                                    initialValues={initialValues}
                                    validationSchema={
                                        mode === "signup" ? signupSchema : loginSchema
                                    }
                                    onSubmit={handleSubmit}
                                >
                                    {({ isSubmitting }) => (
                                        <Form className="space-y-4">
                                            {mode === "signup" && (
                                                <div>
                                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                                        Full name
                                                    </label>
                                                    <div className="relative">
                                                        <UserRound
                                                            size={18}
                                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                                        />
                                                        <Field
                                                            name="name"
                                                            type="text"
                                                            autoComplete="name"
                                                            placeholder="Enter your full name"
                                                            className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                        />
                                                    </div>
                                                    <ErrorMessage
                                                        name="name"
                                                        component="p"
                                                        className="mt-1.5 text-xs text-red-500"
                                                    />
                                                </div>
                                            )}

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-foreground">
                                                    Email address
                                                </label>
                                                <div className="relative">
                                                    <Mail
                                                        size={18}
                                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                                    />
                                                    <Field
                                                        name="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder="you@example.com"
                                                        className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                    />
                                                </div>
                                                <ErrorMessage
                                                    name="email"
                                                    component="p"
                                                    className="mt-1.5 text-xs text-red-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-foreground">
                                                    Password
                                                </label>
                                                <div className="relative">
                                                    <LockKeyhole
                                                        size={18}
                                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                                    />
                                                    <Field
                                                        name="password"
                                                        type={showPassword ? "text" : "password"}
                                                        autoComplete={
                                                            mode === "login"
                                                                ? "current-password"
                                                                : "new-password"
                                                        }
                                                        placeholder="Enter your password"
                                                        className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-12 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPassword((value) => !value)}
                                                        aria-label={
                                                            showPassword ? "Hide password" : "Show password"
                                                        }
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                                                    >
                                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                                    </button>
                                                </div>
                                                <ErrorMessage
                                                    name="password"
                                                    component="p"
                                                    className="mt-1.5 text-xs text-red-500"
                                                />
                                            </div>

                                            {mode === "signup" && (
                                                <div>
                                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                                        Confirm password
                                                    </label>
                                                    <div className="relative">
                                                        <LockKeyhole
                                                            size={18}
                                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                                        />
                                                        <Field
                                                            name="confirmPassword"
                                                            type={showConfirmPassword ? "text" : "password"}
                                                            autoComplete="new-password"
                                                            placeholder="Confirm your password"
                                                            className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-12 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setShowConfirmPassword((value) => !value)
                                                            }
                                                            aria-label={
                                                                showConfirmPassword
                                                                    ? "Hide confirm password"
                                                                    : "Show confirm password"
                                                            }
                                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                                                        >
                                                            {showConfirmPassword ? (
                                                                <EyeOff size={18} />
                                                            ) : (
                                                                <Eye size={18} />
                                                            )}
                                                        </button>
                                                    </div>
                                                    <ErrorMessage
                                                        name="confirmPassword"
                                                        component="p"
                                                        className="mt-1.5 text-xs text-red-500"
                                                    />
                                                </div>
                                            )}

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="flex w-full items-center justify-center rounded-xl bg-primary px-5 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {mode === "login"
                                                    ? "Sign In to Student Portal"
                                                    : "Create Student Account"}
                                            </button>
                                        </Form>
                                    )}
                                </Formik>

                                <p className="mt-6 text-center text-xs leading-5 text-muted">
                                    This is a local demonstration portal. Account information
                                    is stored only in this browser.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
