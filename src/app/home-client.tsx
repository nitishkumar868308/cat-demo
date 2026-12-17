
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    BriefcaseBusiness,
    GraduationCap,
    Lightbulb,
    Users,
} from "lucide-react";

import Header from "@/components/public/header";
import HeroSection from "@/components/public/hero-section";
import Footer from "@/components/public/footer";
import ScrollReveal from "@/components/public/scroll-reveal";

const learningFeatures = [
    {
        icon: BookOpen,
        title: "Career-focused learning",
        description:
            "Explore learning pathways designed to help develop practical and professional skills.",
    },
    {
        icon: Lightbulb,
        title: "Practical development",
        description:
            "Build knowledge through an approach that connects learning with real-world opportunities.",
    },
    {
        icon: Users,
        title: "Student community",
        description:
            "Learn, collaborate and grow in an environment that encourages personal development.",
    },
];

const programmeAreas = [
    {
        number: "01",
        title: "Professional Programmes",
        description:
            "Explore professional learning opportunities and develop skills for your career journey.",
        icon: BriefcaseBusiness,
    },
    {
        number: "02",
        title: "Technology & Digital Skills",
        description:
            "Discover technology-oriented learning pathways and practical digital capabilities.",
        icon: Lightbulb,
    },
    {
        number: "03",
        title: "Skills Development",
        description:
            "Build your knowledge, confidence and abilities through continued learning.",
        icon: GraduationCap,
    },
];

export default function HomePage() {
    return (
        <main className="min-h-screen overflow-hidden bg-background text-foreground">
            <Header />

            <HeroSection />

            <section
                id="about"
                className="container-width grid gap-12 border-t border-border py-24 lg:grid-cols-[.8fr_1.2fr]"
            >
                <ScrollReveal direction="right">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                        About CAT
                    </p>

                    <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                        Learning that moves you forward.
                    </h2>
                </ScrollReveal>

                <ScrollReveal direction="left" delay={0.15}>
                    <p className="text-base leading-8 text-muted">
                        Education is about more than acquiring knowledge. It is about
                        developing confidence, building useful skills and preparing for
                        future opportunities. Explore the College of Advanced Technology
                        and discover a learning journey that supports your ambitions.
                    </p>

                    <Link
                        href="/courses"
                        className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3"
                    >
                        Discover learning areas <ArrowRight size={17} />
                    </Link>
                </ScrollReveal>
            </section>

            <section
                id="programmes"
                className="border-y border-border bg-surface/50 py-24"
            >
                <div className="container-width">
                    <ScrollReveal>
                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div className="max-w-2xl">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                                    Explore opportunities
                                </p>

                                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                                    Discover Your Learning Path
                                </h2>

                                <p className="mt-4 leading-7 text-muted">
                                    Explore different areas of learning and find a direction
                                    that matches your interests and ambitions.
                                </p>
                            </div>

                            <span className="text-sm text-muted">
                                Learning areas · Demonstration content
                            </span>
                        </div>
                    </ScrollReveal>

                    <div className="mt-12 grid gap-5 md:grid-cols-3">
                        {programmeAreas.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <ScrollReveal key={item.number} delay={index * 0.15}>
                                    <motion.article
                                        whileHover={{ y: -9 }}
                                        transition={{ duration: 0.3 }}
                                        className="h-full rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-primary hover:shadow-xl hover:shadow-primary/5"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-secondary transition-colors">
                                                <Icon size={26} />
                                            </div>

                                            <span className="text-sm font-bold text-muted">
                                                {item.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-8 text-xl font-bold text-foreground">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 min-h-20 text-sm leading-7 text-muted">
                                            {item.description}
                                        </p>

                                        <Link
                                            href="/courses"
                                            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3"
                                        >
                                            Explore <ArrowUpRight size={16} />
                                        </Link>
                                    </motion.article>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="container-width py-24">
                <ScrollReveal>
                    <div className="mb-12 max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                            The CAT experience
                        </p>

                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                            More than just a classroom.
                        </h2>

                        <p className="mt-4 leading-7 text-muted">
                            A learning journey is shaped by knowledge, practical development
                            and the people you learn alongside.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid gap-5 md:grid-cols-3">
                    {learningFeatures.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <ScrollReveal key={feature.title} delay={index * 0.15}>
                                <motion.article
                                    whileHover={{ y: -8 }}
                                    className="h-full rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-primary"
                                >
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-secondary">
                                        <Icon size={24} />
                                    </div>

                                    <h3 className="text-lg font-bold">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-muted">
                                        {feature.description}
                                    </p>
                                </motion.article>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </section>

            <section id="admissions" className="container-width pb-24">
                <ScrollReveal>
                    <div className="relative isolate overflow-hidden rounded-[30px] border border-white/10 bg-[#081426] px-7 py-16 shadow-2xl sm:px-12 lg:px-16">
                        <motion.div
                            className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-cyan-400/20 blur-[100px]"
                            animate={{
                                x: [0, -35, 0],
                                y: [0, 35, 0],
                                scale: [1, 1.2, 1],
                            }}
                            transition={{
                                duration: 9,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        <motion.div
                            className="pointer-events-none absolute -bottom-40 right-[35%] h-96 w-96 rounded-full bg-blue-500/20 blur-[110px]"
                            animate={{
                                x: [0, 35, 0],
                                y: [0, -25, 0],
                            }}
                            transition={{
                                duration: 11,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        <div className="relative z-10 max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                                Take the next step
                            </p>

                            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                                Ready to explore your future?
                            </h2>

                            <p className="mt-5 max-w-xl leading-7 text-white/75">
                                Start exploring learning opportunities and take the first
                                step towards your educational goals.
                            </p>

                            <motion.div
                                animate={{
                                    y: [0, -4, 0],
                                    boxShadow: [
                                        "0 8px 25px rgba(34,211,238,.15)",
                                        "0 12px 40px rgba(34,211,238,.32)",
                                        "0 8px 25px rgba(34,211,238,.15)",
                                    ],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="mt-8 inline-flex rounded-xl gap-4"
                            >
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-3 rounded-xl bg-red-300 px-7 py-4 text-sm font-extrabold text-[#071426] transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
                                >
                                    Explore Admissions <ArrowUpRight size={18} />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-3 rounded-xl bg-cyan-300 px-7 py-4 text-sm font-extrabold text-[#071426] transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
                                >
                                    Get in Touch <ArrowRight size={18} />
                                </Link>
                            </motion.div>
                        </div>

                        <motion.div
                            className="pointer-events-none absolute right-[8%] top-1/2 hidden -translate-y-1/2 lg:block"
                            animate={{
                                y: ["-50%", "calc(-50% - 14px)", "-50%"],
                                rotate: [0, 7, 0, -7, 0],
                            }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <GraduationCap
                                size={190}
                                strokeWidth={0.65}
                                className="text-white/10"
                            />
                        </motion.div>
                    </div>
                </ScrollReveal>
            </section>

            <Footer />
        </main>
    );
}
