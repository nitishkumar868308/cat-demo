
"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Mail,
    Phone,
    MapPin,
    MessageCircle,
    Send,
    Clock3,
    HelpCircle,
    ChevronDown,
    GraduationCap,
    Sparkles,
    CheckCircle2,
    Headphones,
} from "lucide-react";

import Header from "@/components/public/header";
import Footer from "@/components/public/footer";
import ScrollReveal from "@/components/public/scroll-reveal";

const faqs = [
    {
        question: "How can I enquire about learning opportunities?",
        answer: "You can use the contact form on this page to share your interest and questions. This prototype stores enquiries locally in your browser.",
    },
    {
        question: "Where can I explore learning areas?",
        answer: "Visit the Courses page to explore the demonstration learning categories available in this prototype.",
    },
    {
        question: "Can I submit an admission enquiry?",
        answer: "Yes. Visit the Admissions page and complete the enquiry form. Please note that the current version is a local demonstration, not a live application system.",
    },
    {
        question: "Can I access the student portal?",
        answer: "Use the Student Login option on the website to access the local demonstration student portal.",
    },
];

const validationSchema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your full name.").required("Name is required."),
    email: Yup.string().trim().email("Enter a valid email.").required("Email is required."),
    subject: Yup.string().trim().required("Please enter a subject."),
    category: Yup.string().required("Please select a category."),
    message: Yup.string().trim().min(10, "Please provide at least 10 characters.").max(1000, "Maximum 1000 characters.").required("Message is required."),
});

type ContactValues = {
    name: string;
    email: string;
    subject: string;
    category: string;
    message: string;
};

const initialValues: ContactValues = {
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
};

export default function ContactPage() {
    const [activeFaq, setActiveFaq] = useState<number | null>(0);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (
        values: ContactValues,
        helpers: {
            resetForm: () => void;
            setSubmitting: (value: boolean) => void;
        }
    ) => {
        try {
            const key = "cat_contact_messages";
            const stored = localStorage.getItem(key);
            const messages = stored ? JSON.parse(stored) : [];

            if (!Array.isArray(messages)) {
                throw new Error("Invalid contact message storage.");
            }

            const newMessage = {
                id: `MSG-${Date.now()}`,
                ...values,
                status: "New",
                createdAt: new Date().toISOString(),
            };

            localStorage.setItem(key, JSON.stringify([newMessage, ...messages]));
            helpers.resetForm();
            setSubmitted(true);
            toast.success("Your message has been saved!");
        } catch {
            toast.error("Unable to save your message. Please try again.");
        } finally {
            helpers.setSubmitting(false);
        }
    };

    return (
        <>
            <Header />

            <main className="overflow-hidden">
                {/* HERO */}
                <section className="relative flex min-h-[510px] items-center overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2200&q=90')",
                        }}
                    />
                    <div className="absolute inset-0 bg-[#081323]/90" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#081323] via-[#081323]/85 to-[#081323]/50" />

                    <motion.div
                        animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-primary/20 blur-[100px]"
                    />

                    <motion.div
                        animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-secondary/15 blur-[100px]"
                    />

                    <div className="container-width relative z-10 py-24">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-3xl"
                        >
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md">
                                <MessageCircle size={16} className="text-accent" />
                                We'd Love to Hear From You
                            </div>

                            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
                                Let's Start a{" "}
                                <span className="gradient-text">Conversation.</span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                                Have a question, need guidance or want to learn
                                more about CAT? Share your message and take the
                                next step towards your goals.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <a
                                    href="#contact-form"
                                    className="inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white shadow-xl shadow-primary/25 transition hover:-translate-y-1 hover:bg-primary/90"
                                >
                                    Send a Message
                                    <ArrowRight size={19} />
                                </a>

                                <Link
                                    href="/admissions"
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    Admissions
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* CONTACT INTRO */}
                <section className="py-20">
                    <div className="container-width">
                        <ScrollReveal>
                            <div className="mx-auto max-w-2xl text-center">
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                                    Get in Touch
                                </span>
                                <h2 className="mt-4 text-3xl font-black text-foreground sm:text-4xl">
                                    How Can We Help You?
                                </h2>
                                <p className="mt-5 leading-8 text-muted">
                                    Whether you're exploring learning
                                    opportunities or have a general question,
                                    choose the most relevant topic and send us
                                    a message.
                                </p>
                            </div>
                        </ScrollReveal>

                        <div className="mt-14 grid gap-6 md:grid-cols-3">
                            {[
                                {
                                    icon: GraduationCap,
                                    title: "Admissions Enquiries",
                                    description: "Questions about exploring learning opportunities and getting started.",
                                    link: "/admissions",
                                    linkText: "Explore Admissions",
                                },
                                {
                                    icon: BookOpenIcon,
                                    title: "Learning Areas",
                                    description: "Discover the learning categories presented on our website.",
                                    link: "/courses",
                                    linkText: "Explore Courses",
                                },
                                {
                                    icon: Headphones,
                                    title: "General Questions",
                                    description: "Share your questions, feedback or suggestions through our form.",
                                    link: "#contact-form",
                                    linkText: "Send a Message",
                                },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <ScrollReveal key={item.title}>
                                        <motion.div
                                            whileHover={{ y: -7 }}
                                            className="h-full rounded-2xl border border-border bg-surface p-7 transition-shadow hover:shadow-xl hover:shadow-primary/5"
                                        >
                                            <div className="mb-5 inline-flex rounded-2xl bg-primary/10 p-4 text-primary">
                                                <Icon size={27} />
                                            </div>
                                            <h3 className="text-lg font-bold text-foreground">
                                                {item.title}
                                            </h3>
                                            <p className="mt-3 min-h-[72px] text-sm leading-7 text-muted">
                                                {item.description}
                                            </p>
                                            <Link
                                                href={item.link}
                                                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3"
                                            >
                                                {item.linkText}
                                                <ArrowRight size={16} />
                                            </Link>
                                        </motion.div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* FORM */}
                <section
                    id="contact-form"
                    className="relative overflow-hidden bg-surface py-24"
                >
                    <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />
                    <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary/10 blur-[100px]" />

                    <div className="container-width relative z-10 grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
                        <ScrollReveal>
                            <div className="lg:sticky lg:top-28">
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                                    Contact CAT
                                </span>
                                <h2 className="mt-4 text-3xl font-black leading-tight text-foreground sm:text-4xl lg:text-5xl">
                                    Your Questions Matter.
                                </h2>
                                <p className="mt-6 leading-8 text-muted">
                                    Tell us what you would like to know. Select
                                    a topic, write your message and save your
                                    enquiry in this demonstration experience.
                                </p>

                                <div className="mt-10 space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                            <Mail size={22} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground">Email Enquiries</p>
                                            <p className="text-sm text-muted">Use the message form to share your question.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="rounded-xl bg-secondary/10 p-3 text-secondary">
                                            <Clock3 size={22} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground">Share at Your Convenience</p>
                                            <p className="text-sm text-muted">Complete the form whenever you're ready.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="rounded-xl bg-accent/10 p-3 text-accent">
                                            <MapPin size={22} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground">Location Information</p>
                                            <p className="text-sm text-muted">Official campus address to be configured.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 rounded-2xl border border-border bg-background p-5">
                                    <p className="text-xs leading-6 text-muted">
                                        Prototype notice: this form stores
                                        messages in your browser only. It does
                                        not send an email or contact CAT staff.
                                        Official contact details can be added
                                        once verified.
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal>
                            <div className="rounded-3xl border border-border bg-background p-6 shadow-2xl shadow-black/5 sm:p-9">
                                {submitted && (
                                    <div className="mb-7 flex items-start gap-3 rounded-xl border border-secondary/30 bg-secondary/10 p-4">
                                        <CheckCircle2 className="mt-0.5 shrink-0 text-secondary" size={22} />
                                        <div>
                                            <p className="font-bold text-foreground">Message saved successfully!</p>
                                            <p className="mt-1 text-sm text-muted">
                                                Your demo message is saved in this browser.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <h3 className="text-2xl font-black text-foreground">
                                    Send Us a Message
                                </h3>
                                <p className="mt-2 text-sm text-muted">
                                    Complete the details below.
                                </p>

                                <Formik
                                    initialValues={initialValues}
                                    validationSchema={validationSchema}
                                    onSubmit={handleSubmit}
                                >
                                    {({ isSubmitting }) => (
                                        <Form className="mt-8 space-y-6">
                                            <div className="grid gap-5 sm:grid-cols-2">
                                                <div className="space-y-2">
                                                    <label htmlFor="name" className="text-sm font-semibold text-foreground">
                                                        Full Name *
                                                    </label>
                                                    <Field
                                                        id="name"
                                                        name="name"
                                                        placeholder="Your full name"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                    />
                                                    <ErrorMessage name="name" component="p" className="text-xs text-red-500" />
                                                </div>

                                                <div className="space-y-2">
                                                    <label htmlFor="email" className="text-sm font-semibold text-foreground">
                                                        Email Address *
                                                    </label>
                                                    <Field
                                                        id="email"
                                                        name="email"
                                                        type="email"
                                                        placeholder="you@example.com"
                                                        className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                    />
                                                    <ErrorMessage name="email" component="p" className="text-xs text-red-500" />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label htmlFor="category" className="text-sm font-semibold text-foreground">
                                                    Enquiry Category *
                                                </label>
                                                <Field
                                                    as="select"
                                                    id="category"
                                                    name="category"
                                                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                >
                                                    <option value="">Choose a category</option>
                                                    <option value="Admissions">Admissions</option>
                                                    <option value="Learning Areas">Learning Areas</option>
                                                    <option value="Student Support">Student Support</option>
                                                    <option value="General Enquiry">General Enquiry</option>
                                                    <option value="Feedback">Feedback</option>
                                                    <option value="Other">Other</option>
                                                </Field>
                                                <ErrorMessage name="category" component="p" className="text-xs text-red-500" />
                                            </div>

                                            <div className="space-y-2">
                                                <label htmlFor="subject" className="text-sm font-semibold text-foreground">
                                                    Subject *
                                                </label>
                                                <Field
                                                    id="subject"
                                                    name="subject"
                                                    placeholder="What is your message about?"
                                                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                />
                                                <ErrorMessage name="subject" component="p" className="text-xs text-red-500" />
                                            </div>

                                            <div className="space-y-2">
                                                <label htmlFor="message" className="text-sm font-semibold text-foreground">
                                                    Your Message *
                                                </label>
                                                <Field
                                                    as="textarea"
                                                    id="message"
                                                    name="message"
                                                    rows={6}
                                                    maxLength={1000}
                                                    placeholder="Write your message here..."
                                                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
                                                />
                                                <ErrorMessage name="message" component="p" className="text-xs text-red-500" />
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {isSubmitting ? "Saving..." : "Send Message"}
                                                <Send size={18} className="transition group-hover:translate-x-1" />
                                            </button>

                                            <p className="text-center text-xs leading-6 text-muted">
                                                Demo only — no email or external message will be sent.
                                            </p>
                                        </Form>
                                    )}
                                </Formik>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-24">
                    <div className="container-width grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                        <ScrollReveal>
                            <div>
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                                    FAQs
                                </span>
                                <h2 className="mt-4 text-3xl font-black text-foreground sm:text-4xl">
                                    Frequently Asked Questions
                                </h2>
                                <p className="mt-5 leading-8 text-muted">
                                    Quick answers to common questions about
                                    exploring CAT and using this website.
                                </p>
                                <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-4">
                                    <HelpCircle className="text-primary" size={23} />
                                    <span className="text-sm font-semibold text-foreground">
                                        Still have a question? Send us a message.
                                    </span>
                                </div>
                            </div>
                        </ScrollReveal>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => {
                                const isOpen = activeFaq === index;

                                return (
                                    <ScrollReveal key={faq.question}>
                                        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setActiveFaq(isOpen ? null : index)
                                                }
                                                aria-expanded={isOpen}
                                                className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                                            >
                                                <span className="font-bold text-foreground">
                                                    {faq.question}
                                                </span>
                                                <motion.span
                                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                                    className="shrink-0 text-primary"
                                                >
                                                    <ChevronDown size={21} />
                                                </motion.span>
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.25 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="px-5 pb-6 text-sm leading-7 text-muted sm:px-6">
                                                            {faq.answer}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="pb-24">
                    <div className="container-width">
                        <ScrollReveal>
                            <div className="relative overflow-hidden rounded-3xl bg-[#101B2D] px-7 py-16 text-center sm:px-14">
                                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/25 blur-[90px]" />
                                <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-secondary/20 blur-[90px]" />

                                <div className="relative z-10">
                                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-accent">
                                        <Sparkles size={31} />
                                    </div>
                                    <h2 className="mx-auto max-w-2xl text-3xl font-black text-white sm:text-4xl">
                                        Ready to Explore Your Future?
                                    </h2>
                                    <p className="mx-auto mt-5 max-w-xl leading-8 text-white/65">
                                        Explore learning areas and discover
                                        opportunities that align with your goals.
                                    </p>
                                    <Link
                                        href="/courses"
                                        className="mt-8 inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-primary/90"
                                    >
                                        Explore Learning Areas
                                        <ArrowRight size={19} />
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

function BookOpenIcon({ size = 24 }: { size?: number }) {
    return <GraduationCap size={size} />;
}
