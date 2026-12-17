
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import {
    Eye,
    EyeOff,
    GraduationCap,
    LockKeyhole,
    Mail,
    ArrowRight,
    ShieldCheck,
    Sparkles,
    BookOpen,
    Users,
    CheckCircle2,
} from "lucide-react";

import ThemeToggle from "@/components/shared/theme-toggle";
import {
    getCurrentSession,
    loginDemoUser,
} from "@/lib/auth/demo-auth";
import { getDashboardPath } from "@/lib/auth/permissions";
import type { LoginCredentials } from "@/types/auth";

const validationSchema = Yup.object({
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email is required."),
    password: Yup.string()
        .required("Password is required."),
});

const demoAccounts = [
    {
        role: "College Administrator",
        shortRole: "Admin",
        email: "admin@cat.demo",
        password: "CatDemo@2026",
        initials: "CA",
    },
    {
        role: "Academic Staff",
        shortRole: "Staff",
        email: "peter.staff@cat.demo",
        password: "CatDemo@2026",
        initials: "PS",
    },
];

export default function LoginForm() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    const initialValues: LoginCredentials = {
        email: "",
        password: "",
    };

    useEffect(() => {
        const session = getCurrentSession();

        if (session) {
            router.replace(getDashboardPath(session.role));
        }
    }, [router]);

    const handleSubmit = (values: LoginCredentials) => {
        const result = loginDemoUser({
            email: values.email.trim().toLowerCase(),
            password: values.password,
        });

        if (!result.success) {
            toast.error(result.message);
            return;
        }

        toast.success(`Welcome, ${result.session.name}!`);
        router.replace(getDashboardPath(result.session.role));
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-3 py-5 text-foreground sm:px-6 lg:px-8">

            {/* Background decorations */}
            <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />

            <div className="absolute right-5 top-5 z-30">
                <ThemeToggle />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="relative z-10 grid w-full max-w-[1250px] overflow-hidden rounded-[28px] border border-border bg-surface shadow-2xl shadow-black/10 lg:min-h-[760px] lg:grid-cols-[1.08fr_0.92fr]"
            >

                {/* LEFT IMAGE AND CREDENTIALS */}
                <section className="relative flex min-h-[680px] flex-col overflow-hidden bg-[#321d29] p-6 text-white sm:p-9 lg:p-11">

                    {/* College image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-40"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=90')",
                        }}
                    />

                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#281923]/95 via-[#542b3b]/85 to-[#211722]/95" />

                    {/* Floating decorations */}
                    <motion.div
                        animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="pointer-events-none absolute -right-16 top-28 h-64 w-64 rounded-full border border-white/15"
                    />

                    <motion.div
                        animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="pointer-events-none absolute right-8 top-52 h-36 w-36 rounded-full border border-white/15"
                    />

                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="pointer-events-none absolute bottom-32 left-10 h-20 w-20 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md"
                    />

                    {/* Brand */}
                    <div className="relative z-10 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-xl backdrop-blur-xl">
                            <GraduationCap size={27} />
                        </div>

                        <div>
                            <p className="text-sm font-extrabold tracking-wide">
                                COLLEGE OF ADVANCED
                            </p>
                            <p className="mt-0.5 text-[11px] font-semibold tracking-[0.28em] text-white/65">
                                TECHNOLOGY · KENYA
                            </p>
                        </div>
                    </div>

                    {/* Main message */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                        className="relative z-10 mb-8 mt-14 max-w-lg"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-xl">
                            <Sparkles size={14} />
                            Your professional workspace
                        </span>

                        <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] sm:text-5xl">
                            Empowering
                            <span className="mt-2 block text-[#e6b77c]">
                                knowledge.
                            </span>
                            Inspiring futures.
                        </h1>

                        <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                            Access your academic and administrative workspace.
                            Manage learning, teaching and college operations
                            through one connected platform.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-5">
                            <div className="flex items-center gap-2 text-xs font-medium text-white/80">
                                <BookOpen size={17} className="text-[#e6b77c]" />
                                Academic Management
                            </div>
                            <div className="flex items-center gap-2 text-xs font-medium text-white/80">
                                <Users size={17} className="text-[#e6b77c]" />
                                Connected Campus
                            </div>
                        </div>
                    </motion.div>

                    {/* Demo credentials */}
                    <div className="relative z-10 mt-auto rounded-2xl border border-white/15 bg-black/20 p-4 backdrop-blur-xl sm:p-5">

                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-bold">
                                    Demo Login Credentials
                                </p>
                                <p className="mt-1 text-[11px] text-white/55">
                                    Select an account to autofill login details.
                                </p>
                            </div>

                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                <ShieldCheck size={19} className="text-[#e6b77c]" />
                            </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {demoAccounts.map((account, index) => (
                                <motion.div
                                    key={account.email}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.25 + index * 0.06 }}
                                    className="min-w-0"
                                >
                                    <DemoAccountButton account={account} />
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                            <span className="text-[10px] text-white/50">
                                Demo password
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    void navigator.clipboard
                                        .writeText("CatDemo@2026")
                                        .then(() => toast.success("Demo password copied!"))
                                        .catch(() => toast.error("Unable to copy password."));
                                }}
                                className="rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/85 transition hover:bg-white/20"
                            >
                                CatDemo@2026 · Copy
                            </button>
                        </div>
                    </div>

                    <p className="relative z-10 mt-5 text-[10px] text-white/45">
                        Practical learning. Professional growth. A brighter future.
                    </p>
                </section>

                {/* RIGHT LOGIN FORM */}
                <section className="relative flex items-center justify-center px-6 py-12 sm:px-10 lg:px-12">

                    <div className="w-full max-w-md">

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25, duration: 0.6 }}
                        >
                            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <LockKeyhole size={27} />
                            </div>

                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">
                                Secure Portal Access
                            </p>

                            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                                Welcome back
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-muted">
                                Sign in with your registered college account
                                to continue to your workspace.
                            </p>
                        </motion.div>

                        <Formik
                            initialValues={initialValues}
                            validationSchema={validationSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ isSubmitting }) => (
                                <Form className="mt-9 space-y-6">

                                    {/* Floating email field */}
                                    <div>
                                        <div className="group relative">
                                            <Mail
                                                size={19}
                                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted transition group-focus-within:text-primary"
                                            />

                                            <Field
                                                id="email"
                                                name="email"
                                                type="email"
                                                autoComplete="username"
                                                placeholder=" "
                                                className="peer h-14 w-full rounded-xl border border-border bg-background pl-12 pr-4 pt-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                                            />

                                            <label
                                                htmlFor="email"
                                                className="pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 text-sm text-muted transition-all peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-2.5 peer-[&:not(:placeholder-shown)]:translate-y-0 peer-[&:not(:placeholder-shown)]:text-[10px]"
                                            >
                                                Email address
                                            </label>
                                        </div>

                                        <ErrorMessage
                                            name="email"
                                            component="p"
                                            className="mt-2 text-xs text-red-500"
                                        />
                                    </div>

                                    {/* Floating password field */}
                                    <div>
                                        <div className="group relative">
                                            <LockKeyhole
                                                size={19}
                                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted transition group-focus-within:text-primary"
                                            />

                                            <Field
                                                id="password"
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                autoComplete="current-password"
                                                placeholder=" "
                                                className="peer h-14 w-full rounded-xl border border-border bg-background pl-12 pr-12 pt-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                                            />

                                            <label
                                                htmlFor="password"
                                                className="pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 text-sm text-muted transition-all peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-2.5 peer-[&:not(:placeholder-shown)]:translate-y-0 peer-[&:not(:placeholder-shown)]:text-[10px]"
                                            >
                                                Password
                                            </label>

                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((value) => !value)}
                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-primary"
                                            >
                                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                            </button>
                                        </div>

                                        <ErrorMessage
                                            name="password"
                                            component="p"
                                            className="mt-2 text-xs text-red-500"
                                        />
                                    </div>

                                    {/* Sign in */}
                                    <motion.button
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting ? "Signing in..." : "Sign In to Portal"}
                                        <ArrowRight size={18} />
                                    </motion.button>
                                </Form>
                            )}
                        </Formik>

                        <div className="my-8 flex items-center gap-3">
                            <div className="h-px flex-1 bg-border" />
                            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                                Secure access
                            </span>
                            <div className="h-px flex-1 bg-border" />
                        </div>

                        <div className="flex items-start gap-3 rounded-xl border border-border bg-surface-card p-4">
                            <ShieldCheck size={19} className="mt-0.5 shrink-0 text-secondary" />
                            <div>
                                <p className="text-xs font-bold">
                                    Protected Demo Environment
                                </p>
                                <p className="mt-1 text-[11px] leading-5 text-muted">
                                    This is a local demonstration. Do not use personal
                                    or real account passwords.
                                </p>
                            </div>
                        </div>

                        <p className="mt-8 text-center text-[11px] text-muted">
                            © {new Date().getFullYear()} College of Advanced Technology · Kenya
                        </p>
                    </div>
                </section>
            </motion.div>
        </main>
    );
}

function DemoAccountButton({
    account,
}: {
    account: {
        role: string;
        shortRole: string;
        email: string;
        password: string;
        initials: string;
    };
}) {
    const [selected, setSelected] = useState(false);

    const fillCredentials = () => {
        const emailInput = document.getElementById("email") as HTMLInputElement | null;
        const passwordInput = document.getElementById("password") as HTMLInputElement | null;

        if (!emailInput || !passwordInput) return;

        const setNativeValue = (
            element: HTMLInputElement,
            value: string,
        ) => {
            const setter = Object.getOwnPropertyDescriptor(
                HTMLInputElement.prototype,
                "value",
            )?.set;

            setter?.call(element, value);
            element.dispatchEvent(new Event("input", { bubbles: true }));
            element.dispatchEvent(new Event("change", { bubbles: true }));
        };

        setNativeValue(emailInput, account.email);
        setNativeValue(passwordInput, account.password);

        setSelected(true);
        toast.success(`${account.role} credentials filled.`);
    };

    return (
        <button
            type="button"
            onClick={fillCredentials}
            className={`flex min-w-0 w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition duration-200 ${selected
                ? "border-[#e6b77c] bg-white/15"
                : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
                }`}
        >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[11px] font-extrabold text-[#e6b77c]">
                {account.initials}
            </span>

            <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-bold text-white">
                    {account.role}
                </span>
                <span className="mt-0.5 block truncate text-[9px] text-white/55">
                    {account.email}
                </span>
            </span>

            {selected ? (
                <CheckCircle2 size={16} className="shrink-0 text-[#e6b77c]" />
            ) : (
                <ArrowRight size={15} className="shrink-0 text-white/50" />
            )}
        </button>
    );
}
