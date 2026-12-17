
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CheckCircle2,
    ClipboardList,
    GraduationCap,
    Mail,
    Phone,
    Send,
    Sparkles,
    User,
    Users,
    FileText,
    Clock3,
    Laptop,
    ShieldCheck,
} from "lucide-react";

import Header from "@/components/public/header";
import Footer from "@/components/public/footer";
import ScrollReveal from "@/components/public/scroll-reveal";

const admissionSteps = [
    {
        number: "01",
        title: "Explore Learning Options",
        description:
            "Explore the available learning categories and identify the area that matches your interests and goals.",
        icon: BookOpen,
    },
    {
        number: "02",
        title: "Send an Enquiry",
        description:
            "Share your contact details and the learning area you are interested in through the enquiry form.",
        icon: ClipboardList,
    },
    {
        number: "03",
        title: "Connect With Our Team",
        description:
            "Our demo enquiry workflow records your interest locally for review within this prototype.",
        icon: Users,
    },
    {
        number: "04",
        title: "Plan Your Next Step",
        description:
            "Review your learning goals and prepare for the next stage once the relevant information is confirmed.",
        icon: GraduationCap,
    },
];

const learningOptions = [
    "Computing & Information Technology",
    "Business & Management",
    "Digital Media & Creative Skills",
    "Professional Development",
    "Digital Technology & Innovation",
    "Communication & Leadership",
    "Not Sure Yet",
];

const benefits = [
    {
        icon: Laptop,
        title: "Practical Learning",
        description: "Build knowledge through practical learning experiences.",
    },
    {
        icon: Users,
        title: "Supportive Environment",
        description: "Learn, collaborate and grow with others.",
    },
    {
        icon: GraduationCap,
        title: "Career Development",
        description: "Focus on skills that support your future goals.",
    },
];

const validationSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .min(2, "Please enter your full name.")
        .required("Full name is required."),
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email address is required."),
    phone: Yup.string()
        .trim()
        .min(7, "Enter a valid phone number.")
        .required("Phone number is required."),
    programme: Yup.string().required("Please select a learning area."),
    learningMode: Yup.string().required("Please select a learning preference."),
    message: Yup.string().max(500, "Message cannot exceed 500 characters."),
});

type EnquiryValues = {
    fullName: string;
    email: string;
    phone: string;
    programme: string;
    learningMode: string;
    message: string;
};

const initialValues: EnquiryValues = {
    fullName: "",
    email: "",
    phone: "",
    programme: "",
    learningMode: "",
    message: "",
};

function FormField({
    label,
    name,
    placeholder,
    type = "text",
    icon: Icon,
}: {
    label: string;
    name: keyof EnquiryValues;
    placeholder: string;
    type?: string;
    icon?: React.ElementType;
}) {
    return (
        <div className="space-y-2">
            <label
                htmlFor={name}
                className="block text-sm font-semibold text-foreground"
            >
                {label}
            </label>

            <div className="relative">
                {Icon && (
                    <Icon
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                )}

                <Field
                    id={name}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    className={`w-full rounded-xl border border-border bg-background py-3.5 ${Icon ? "pl-11" : "px-4"
                        } pr-4 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15`}
                />
            </div>

            <ErrorMessage
                name={name}
                component="p"
                className="text-xs text-red-500"
            />
        </div>
    );
}

export default function AdmissionsPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (
        values: EnquiryValues,
        {
            resetForm,
            setSubmitting,
        }: {
            resetForm: () => void;
            setSubmitting: (value: boolean) => void;
        }
    ) => {
        try {
            const storageKey = "cat_admission_enquiries";
            const existing = localStorage.getItem(storageKey);

            const enquiries = existing ? JSON.parse(existing) : [];

            if (!Array.isArray(enquiries)) {
                throw new Error("Invalid enquiry storage.");
            }

            const newEnquiry = {
                id: `ENQ-${Date.now()}`,
                ...values,
                status: "New",
                createdAt: new Date().toISOString(),
            };

            localStorage.setItem(
                storageKey,
                JSON.stringify([newEnquiry, ...enquiries])
            );

            setSubmitted(true);
            resetForm();
            toast.success("Your enquiry has been saved successfully!");
        } catch {
            toast.error("Unable to save your enquiry. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <Header />

            <main className="overflow-hidden">
                {/* HERO */}
                <section className="relative flex min-h-[620px] items-center overflow-hidden border-b border-border">
                    <div className="absolute inset-0">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage:
                                    "url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2200&q=90')",
                            }}
                        />
                        <div className="absolute inset-0 bg-[#081323]/90" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#081323] via-[#081323]/90 to-[#081323]/45" />
                    </div>

                    <motion.div
                        animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-primary/20 blur-[100px]"
                    />

                    <motion.div
                        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-secondary/15 blur-[100px]"
                    />

                    <div className="container-width relative z-10 py-28">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-3xl"
                        >
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
                                <Sparkles size={16} className="text-accent" />
                                Your Journey Starts Here
                            </div>

                            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
                                Take the First Step Towards Your{" "}
                                <span className="gradient-text">
                                    Future.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                                Discover learning opportunities, explore your
                                interests and take a confident step towards
                                your educational and professional goals.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <a
                                    href="#enquiry"
                                    className="group inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white shadow-xl shadow-primary/25 transition hover:-translate-y-1 hover:bg-primary/90"
                                >
                                    Start Your Enquiry
                                    <ArrowRight
                                        size={19}
                                        className="transition group-hover:translate-x-1"
                                    />
                                </a>

                                <Link
                                    href="/courses"
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    Explore Learning Areas
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>

                            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/70">
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={17} className="text-secondary" />
                                    Explore your interests
                                </span>
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={17} className="text-secondary" />
                                    Share your learning goals
                                </span>
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={17} className="text-secondary" />
                                    Plan your next step
                                </span>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute bottom-12 right-[9%] hidden rounded-2xl border border-white/20 bg-white/10 p-5 text-white shadow-2xl backdrop-blur-xl lg:block"
                    >
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-accent/20 p-3 text-accent">
                                <GraduationCap size={27} />
                            </div>
                            <div>
                                <p className="text-sm font-bold">
                                    Your Future
                                </p>
                                <p className="text-xs text-white/60">
                                    Starts with a step
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* INTRO */}
                <section className="py-24">
                    <div className="container-width grid items-center gap-14 lg:grid-cols-2">
                        <ScrollReveal>
                            <div className="relative">
                                <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />

                                <div className="relative overflow-hidden rounded-3xl border border-border">
                                    <img
                                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
                                        alt="Students collaborating in a learning environment"
                                        className="h-[380px] w-full object-cover sm:h-[470px]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#081323]/55 to-transparent" />
                                </div>

                                <div className="absolute -bottom-6 -right-3 rounded-2xl border border-border bg-surface p-5 shadow-xl sm:-right-6">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-secondary/15 p-3 text-secondary">
                                            <ShieldCheck size={25} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground">
                                                Your Next Chapter
                                            </p>
                                            <p className="text-xs text-muted">
                                                Begins with exploration
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal>
                            <div>
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                                    Admissions at CAT
                                </span>

                                <h2 className="mt-4 text-3xl font-black leading-tight text-foreground sm:text-4xl lg:text-5xl">
                                    Every Great Journey Begins With a{" "}
                                    <span className="text-primary">Decision.</span>
                                </h2>

                                <p className="mt-6 leading-8 text-muted">
                                    Choosing what to learn is an important
                                    decision. Take time to explore your
                                    interests, understand your goals and
                                    discover the learning areas that inspire
                                    you.
                                </p>

                                <p className="mt-4 leading-8 text-muted">
                                    Use this page to share your interest with
                                    the CAT team through our demonstration
                                    enquiry form.
                                </p>

                                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-border bg-surface p-5">
                                        <BookOpen className="mb-3 text-primary" size={25} />
                                        <h3 className="font-bold text-foreground">
                                            Explore Options
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-muted">
                                            Discover areas that match your
                                            interests.
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-border bg-surface p-5">
                                        <GraduationCap className="mb-3 text-secondary" size={25} />
                                        <h3 className="font-bold text-foreground">
                                            Plan Ahead
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-muted">
                                            Think about the skills you want
                                            to develop.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* PROCESS */}
                <section className="bg-surface py-24">
                    <div className="container-width">
                        <ScrollReveal>
                            <div className="mx-auto mb-16 max-w-2xl text-center">
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                                    How It Works
                                </span>
                                <h2 className="mt-4 text-3xl font-black text-foreground sm:text-4xl">
                                    A Simple Starting Point
                                </h2>
                                <p className="mt-4 leading-7 text-muted">
                                    A clear overview of the enquiry journey in
                                    this CAT frontend prototype.
                                </p>
                            </div>
                        </ScrollReveal>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {admissionSteps.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <ScrollReveal key={step.number}>
                                        <motion.div
                                            whileHover={{ y: -8 }}
                                            className="relative h-full rounded-2xl border border-border bg-background p-7 transition-shadow hover:shadow-xl hover:shadow-primary/5"
                                        >
                                            <div className="mb-7 flex items-center justify-between">
                                                <div className="rounded-2xl bg-primary/10 p-4 text-primary">
                                                    <Icon size={26} />
                                                </div>
                                                <span className="text-4xl font-black text-border">
                                                    {step.number}
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-bold text-foreground">
                                                {step.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-muted">
                                                {step.description}
                                            </p>

                                            {index !== admissionSteps.length - 1 && (
                                                <ArrowRight
                                                    size={18}
                                                    className="absolute -right-4 top-12 z-10 hidden text-secondary lg:block"
                                                />
                                            )}
                                        </motion.div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* BENEFITS */}
                <section className="py-24">
                    <div className="container-width">
                        <ScrollReveal>
                            <div className="mb-12 max-w-2xl">
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                                    The Learning Experience
                                </span>
                                <h2 className="mt-4 text-3xl font-black text-foreground sm:text-4xl">
                                    Focus on What Matters
                                </h2>
                            </div>
                        </ScrollReveal>

                        <div className="grid gap-6 md:grid-cols-3">
                            {benefits.map((benefit) => {
                                const Icon = benefit.icon;

                                return (
                                    <ScrollReveal key={benefit.title}>
                                        <div className="flex h-full gap-5 rounded-2xl border border-border bg-surface p-7 transition hover:border-primary/50">
                                            <div className="h-fit rounded-xl bg-primary/10 p-4 text-primary">
                                                <Icon size={25} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-foreground">
                                                    {benefit.title}
                                                </h3>
                                                <p className="mt-2 text-sm leading-7 text-muted">
                                                    {benefit.description}
                                                </p>
                                            </div>
                                        </div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ENQUIRY FORM */}
                <section
                    id="enquiry"
                    className="relative overflow-hidden bg-surface py-24"
                >
                    <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />
                    <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary/10 blur-[100px]" />

                    <div className="container-width relative z-10">
                        <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
                            <ScrollReveal>
                                <div className="lg:sticky lg:top-28">
                                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                                        Get Started
                                    </span>

                                    <h2 className="mt-4 text-3xl font-black leading-tight text-foreground sm:text-4xl lg:text-5xl">
                                        Tell Us About Your{" "}
                                        <span className="text-primary">
                                            Learning Goals.
                                        </span>
                                    </h2>

                                    <p className="mt-6 leading-8 text-muted">
                                        Interested in exploring a learning
                                        opportunity? Share a few details and
                                        record your enquiry in this demo
                                        experience.
                                    </p>

                                    <div className="mt-10 space-y-6">
                                        <div className="flex items-center gap-4">
                                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                                <FileText size={21} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-foreground">
                                                    Simple Enquiry
                                                </p>
                                                <p className="text-sm text-muted">
                                                    Share your interests and goals.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="rounded-xl bg-secondary/10 p-3 text-secondary">
                                                <Clock3 size={21} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-foreground">
                                                    Takes Only a Few Minutes
                                                </p>
                                                <p className="text-sm text-muted">
                                                    Complete the form at your pace.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-10 rounded-2xl border border-border bg-background p-5">
                                        <div className="flex items-start gap-3">
                                            <ShieldCheck
                                                size={21}
                                                className="mt-1 shrink-0 text-secondary"
                                            />
                                            <p className="text-xs leading-6 text-muted">
                                                Prototype notice: this form
                                                saves demonstration enquiries
                                                only in this browser. It does
                                                not submit a real application
                                                or contact the college.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>

                            <ScrollReveal>
                                <div className="rounded-3xl border border-border bg-background p-6 shadow-2xl shadow-black/5 sm:p-9">
                                    {submitted && (
                                        <div className="mb-7 flex items-start gap-3 rounded-xl border border-secondary/30 bg-secondary/10 p-4">
                                            <CheckCircle2
                                                size={22}
                                                className="mt-0.5 shrink-0 text-secondary"
                                            />
                                            <div>
                                                <p className="font-bold text-foreground">
                                                    Enquiry saved successfully!
                                                </p>
                                                <p className="mt-1 text-sm text-muted">
                                                    Your demonstration enquiry
                                                    has been saved in this
                                                    browser.
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mb-8">
                                        <h3 className="text-2xl font-black text-foreground">
                                            Enquiry Form
                                        </h3>
                                        <p className="mt-2 text-sm text-muted">
                                            Fields marked with * are required.
                                        </p>
                                    </div>

                                    <Formik
                                        initialValues={initialValues}
                                        validationSchema={validationSchema}
                                        onSubmit={handleSubmit}
                                    >
                                        {({ isSubmitting }) => (
                                            <Form className="space-y-6">
                                                <div className="grid gap-5 sm:grid-cols-2">
                                                    <FormField
                                                        label="Full Name *"
                                                        name="fullName"
                                                        placeholder="Enter your full name"
                                                        icon={User}
                                                    />
                                                    <FormField
                                                        label="Email Address *"
                                                        name="email"
                                                        type="email"
                                                        placeholder="you@example.com"
                                                        icon={Mail}
                                                    />
                                                </div>

                                                <FormField
                                                    label="Phone Number *"
                                                    name="phone"
                                                    placeholder="Enter your phone number"
                                                    icon={Phone}
                                                />

                                                <div className="space-y-2">
                                                    <label
                                                        htmlFor="programme"
                                                        className="block text-sm font-semibold text-foreground"
                                                    >
                                                        Interested Learning Area *
                                                    </label>

                                                    <Field
                                                        as="select"
                                                        id="programme"
                                                        name="programme"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                    >
                                                        <option value="">
                                                            Select a learning area
                                                        </option>
                                                        {learningOptions.map(
                                                            (option) => (
                                                                <option
                                                                    key={option}
                                                                    value={option}
                                                                >
                                                                    {option}
                                                                </option>
                                                            )
                                                        )}
                                                    </Field>

                                                    <ErrorMessage
                                                        name="programme"
                                                        component="p"
                                                        className="text-xs text-red-500"
                                                    />
                                                </div>

                                                <div className="space-y-2">
                                                    <label
                                                        htmlFor="learningMode"
                                                        className="block text-sm font-semibold text-foreground"
                                                    >
                                                        Learning Preference *
                                                    </label>

                                                    <Field
                                                        as="select"
                                                        id="learningMode"
                                                        name="learningMode"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                    >
                                                        <option value="">
                                                            Select your preference
                                                        </option>
                                                        <option value="On-campus">
                                                            On-campus
                                                        </option>
                                                        <option value="Online">
                                                            Online
                                                        </option>
                                                        <option value="Flexible">
                                                            Flexible
                                                        </option>
                                                        <option value="Not decided">
                                                            Not decided
                                                        </option>
                                                    </Field>

                                                    <ErrorMessage
                                                        name="learningMode"
                                                        component="p"
                                                        className="text-xs text-red-500"
                                                    />
                                                </div>

                                                <div className="space-y-2">
                                                    <label
                                                        htmlFor="message"
                                                        className="block text-sm font-semibold text-foreground"
                                                    >
                                                        Additional Message
                                                    </label>

                                                    <Field
                                                        as="textarea"
                                                        id="message"
                                                        name="message"
                                                        rows={4}
                                                        maxLength={500}
                                                        placeholder="Tell us a little about your learning goals..."
                                                        className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                    />

                                                    <ErrorMessage
                                                        name="message"
                                                        component="p"
                                                        className="text-xs text-red-500"
                                                    />
                                                </div>

                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                                                >
                                                    {isSubmitting
                                                        ? "Saving..."
                                                        : "Submit Enquiry"}
                                                    <Send
                                                        size={18}
                                                        className="transition group-hover:translate-x-1"
                                                    />
                                                </button>

                                                <p className="text-center text-xs leading-6 text-muted">
                                                    This is a local
                                                    demonstration form, not a
                                                    live admissions submission.
                                                </p>
                                            </Form>
                                        )}
                                    </Formik>
                                </div>
                            </ScrollReveal>
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="relative overflow-hidden py-24">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-secondary/10" />

                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 45,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="absolute -right-24 -top-36 h-96 w-96 rounded-full border border-primary/15"
                    />

                    <div className="container-width relative z-10">
                        <ScrollReveal>
                            <div className="rounded-3xl border border-border bg-surface p-8 text-center shadow-2xl shadow-black/5 sm:p-14">
                                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                    <GraduationCap size={34} />
                                </div>

                                <h2 className="mx-auto max-w-3xl text-3xl font-black text-foreground sm:text-4xl lg:text-5xl">
                                    Your Future Is Worth Investing In.
                                </h2>

                                <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted">
                                    Explore your options, discover your
                                    interests and take the next step towards
                                    the future you want to build.
                                </p>

                                <div className="mt-9 flex flex-wrap justify-center gap-4">
                                    <a
                                        href="#enquiry"
                                        className="inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-primary/90"
                                    >
                                        Make an Enquiry
                                        <ArrowRight size={19} />
                                    </a>

                                    <Link
                                        href="/courses"
                                        className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-4 font-bold text-foreground transition hover:border-primary hover:text-primary"
                                    >
                                        Explore Learning Areas
                                        <ArrowUpRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
