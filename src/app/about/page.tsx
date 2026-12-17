
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowRight,
    BookOpen,
    BriefcaseBusiness,
    GraduationCap,
    Lightbulb,
    Target,
    Users,
    Award,
    HeartHandshake,
    Globe2,
    Sparkles,
    Play,
    CheckCircle2,
    MoveUpRight,
    Star,
} from "lucide-react";

import Header from "@/components/public/header";
import Footer from "@/components/public/footer";
import ScrollReveal from "@/components/public/scroll-reveal";

const values = [
    {
        icon: Lightbulb,
        title: "Innovation",
        description:
            "Encouraging creative thinking, curiosity and practical approaches to learning.",
        number: "01",
    },
    {
        icon: Award,
        title: "Excellence",
        description:
            "Promoting high standards in education, personal development and professional skills.",
        number: "02",
    },
    {
        icon: HeartHandshake,
        title: "Integrity",
        description:
            "Building a learning environment founded on respect, responsibility and honesty.",
        number: "03",
    },
    {
        icon: Users,
        title: "Community",
        description:
            "Creating an inclusive environment where students and educators can grow together.",
        number: "04",
    },
];

const learningPoints = [
    {
        number: "01",
        title: "Practical Learning",
        description:
            "Connect classroom concepts with practical activities, projects and real-world scenarios.",
        icon: BookOpen,
    },
    {
        number: "02",
        title: "Career Development",
        description:
            "Build professional knowledge, communication skills and confidence for future opportunities.",
        icon: BriefcaseBusiness,
    },
    {
        number: "03",
        title: "Personal Growth",
        description:
            "Develop critical thinking, creativity, teamwork and lifelong learning habits.",
        icon: GraduationCap,
    },
];

const floatingAnimation = {
    y: [0, -13, 0, 9, 0],
    rotate: [0, 1.5, 0, -1.5, 0],
};

export default function AboutPage() {
    return (
        <>
            <Header />

            <main className="overflow-hidden">

                {/* ================= HERO ================= */}
                <section className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#081426] sm:min-h-[720px]">

                    {/* Background image */}
                    <div
                        className="absolute inset-0 -z-30 scale-105 bg-cover bg-center"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=2200&q=90')",
                        }}
                    />

                    {/* Dark overlays */}
                    <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#071426] via-[#071426]/90 to-[#071426]/40" />
                    <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#071426] via-transparent to-[#071426]/30" />

                    {/* Animated glow */}
                    <motion.div
                        className="absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[120px]"
                        animate={{
                            x: [0, 60, 0],
                            y: [0, 40, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />

                    <motion.div
                        className="absolute -right-32 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-secondary/20 blur-[120px]"
                        animate={{
                            x: [0, -60, 0],
                            y: [0, -35, 0],
                            scale: [1, 1.15, 1],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />

                    {/* Floating decorative elements */}
                    <motion.div
                        className="absolute right-[12%] top-32 hidden h-20 w-20 rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xl lg:block"
                        animate={floatingAnimation}
                        transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div className="flex h-full items-center justify-center text-secondary">
                            <GraduationCap size={35} />
                        </div>
                    </motion.div>

                    <motion.div
                        className="absolute bottom-28 right-[28%] hidden h-14 w-14 rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl lg:flex lg:items-center lg:justify-center"
                        animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Sparkles size={24} className="text-[#D6AC62]" />
                    </motion.div>

                    <div className="container-width relative z-10 py-28 lg:py-36">
                        <div className="max-w-4xl">

                            <motion.div
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7 }}
                                className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-secondary backdrop-blur-xl"
                            >
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                                </span>
                                Discover College of Advanced Technology
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 35 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.85, delay: 0.12 }}
                                className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[76px]"
                            >
                                Education That
                                <span className="mt-2 block bg-gradient-to-r from-[#39C6D8] via-[#70DCE7] to-white bg-clip-text text-transparent">
                                    Moves You Forward.
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.25 }}
                                className="mt-8 max-w-2xl text-base leading-8 text-white/70 sm:text-lg"
                            >
                                Discover a learning philosophy focused on knowledge,
                                practical skills, creativity and professional growth.
                                Take the next step towards building your future.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="mt-10 flex flex-wrap gap-4"
                            >
                                <Link
                                    href="/courses"
                                    className="group inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white shadow-xl shadow-primary/25 transition duration-300 hover:-translate-y-1 hover:brightness-110"
                                >
                                    Explore Programmes
                                    <ArrowRight
                                        size={19}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Link>

                                <Link
                                    href="/admissions"
                                    className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/20"
                                >
                                    Admissions
                                    <MoveUpRight size={18} />
                                </Link>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8, duration: 1 }}
                                className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-white/60"
                            >
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-secondary" />
                                    Practical Learning
                                </span>
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-secondary" />
                                    Professional Development
                                </span>
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-secondary" />
                                    Future-focused Skills
                                </span>
                            </motion.div>
                        </div>
                    </div>

                    {/* Floating information card */}
                    <motion.div
                        className="absolute bottom-16 right-[7%] hidden max-w-[255px] rounded-2xl border border-white/15 bg-[#14243A]/80 p-5 shadow-2xl backdrop-blur-2xl xl:block"
                        animate={floatingAnimation}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                            <Lightbulb size={23} />
                        </div>
                        <p className="text-sm font-bold text-white">
                            Learn. Grow. Achieve.
                        </p>
                        <p className="mt-2 text-xs leading-6 text-white/55">
                            Build knowledge and develop the confidence to take your next step.
                        </p>
                    </motion.div>

                    {/* Bottom scroll indicator */}
                    <motion.div
                        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 sm:flex"
                        animate={{ y: [0, 7, 0] }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em]">
                            Scroll to discover
                        </span>
                        <div className="h-9 w-5 rounded-full border border-white/30 p-1">
                            <div className="mx-auto h-2 w-1 rounded-full bg-secondary" />
                        </div>
                    </motion.div>
                </section>

                {/* ================= INTRODUCTION ================= */}
                <section className="container-width py-24 lg:py-32">
                    <div className="grid items-center gap-16 lg:grid-cols-2">

                        <ScrollReveal direction="left">
                            <div className="relative mx-auto w-full max-w-[570px]">

                                <motion.div
                                    className="absolute -left-5 -top-5 h-32 w-32 rounded-3xl border border-secondary/30"
                                    animate={{ rotate: [0, 8, 0] }}
                                    transition={{
                                        duration: 8,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                />

                                <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface-card p-2 shadow-2xl">
                                    <div
                                        className="relative min-h-[430px] overflow-hidden rounded-[22px] bg-cover bg-center"
                                        style={{
                                            backgroundImage:
                                                "url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=90')",
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/90 via-[#081426]/10 to-transparent" />

                                        <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-xl">
                                                <Sparkles size={15} className="text-secondary" />
                                                Learning for tomorrow
                                            </div>
                                            <h3 className="max-w-sm text-3xl font-black leading-tight text-white">
                                                Knowledge opens doors to new possibilities.
                                            </h3>
                                        </div>
                                    </div>
                                </div>

                                <motion.div
                                    className="absolute -bottom-7 -right-5 hidden rounded-2xl border border-border bg-surface-card p-5 shadow-xl sm:block"
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{
                                        duration: 5,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                            <BookOpen size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-foreground">
                                                Learning
                                            </p>
                                            <p className="mt-1 text-xs text-muted">
                                                Beyond the classroom
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                                    <span className="h-px w-9 bg-secondary" />
                                    Who We Are
                                </p>

                                <h2 className="text-3xl font-black leading-tight text-foreground sm:text-4xl lg:text-[48px]">
                                    Building Skills.
                                    <span className="block text-primary">
                                        Creating Possibilities.
                                    </span>
                                </h2>

                                <p className="mt-7 leading-8 text-muted">
                                    College of Advanced Technology is presented through this
                                    platform as a learning-focused institution. This website
                                    highlights an educational approach centred on knowledge,
                                    practical skills and professional development.
                                </p>

                                <p className="mt-5 leading-8 text-muted">
                                    Our goal is to make information about learning opportunities,
                                    programmes and the student experience easy to explore.
                                    Detailed institutional information can be updated through
                                    the college administration.
                                </p>

                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    <div className="rounded-2xl border border-border bg-surface p-5">
                                        <BookOpen size={23} className="text-primary" />
                                        <p className="mt-3 text-sm font-bold text-foreground">
                                            Knowledge
                                        </p>
                                        <p className="mt-1 text-xs text-muted">
                                            Build strong foundations
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-border bg-surface p-5">
                                        <Target size={23} className="text-secondary" />
                                        <p className="mt-3 text-sm font-bold text-foreground">
                                            Purpose
                                        </p>
                                        <p className="mt-1 text-xs text-muted">
                                            Move towards your goals
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    href="/contact"
                                    className="group mt-9 inline-flex items-center gap-3 font-bold text-primary transition-all hover:gap-5"
                                >
                                    Get in Touch
                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* ================= VISION & MISSION ================= */}
                <section className="relative overflow-hidden border-y border-border bg-surface py-24 lg:py-28">
                    <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[110px]" />

                    <div className="container-width relative">
                        <ScrollReveal>
                            <div className="mx-auto mb-16 max-w-2xl text-center">
                                <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                                    Our Direction
                                </p>
                                <h2 className="text-3xl font-black text-foreground sm:text-5xl">
                                    Learning With a Purpose
                                </h2>
                                <p className="mt-5 leading-8 text-muted">
                                    A clear educational direction that connects knowledge,
                                    skills and personal development.
                                </p>
                            </div>
                        </ScrollReveal>

                        <div className="grid gap-7 md:grid-cols-2">

                            <ScrollReveal direction="left">
                                <motion.div
                                    whileHover={{ y: -8 }}
                                    transition={{ duration: 0.3 }}
                                    className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface-card p-8 sm:p-10"
                                >
                                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition duration-500 group-hover:bg-primary/20" />

                                    <div className="relative">
                                        <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                                            <Target size={31} />
                                        </div>

                                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                                            Our Vision
                                        </p>

                                        <h3 className="text-2xl font-black text-foreground sm:text-3xl">
                                            A Future of Opportunity
                                        </h3>

                                        <p className="mt-5 leading-8 text-muted">
                                            To support a learning environment where individuals
                                            can develop knowledge, discover their potential
                                            and prepare for changing professional opportunities.
                                        </p>

                                        <div className="mt-8 flex items-center gap-2 text-sm font-bold text-primary">
                                            <Star size={16} />
                                            Discover your potential
                                        </div>
                                    </div>
                                </motion.div>
                            </ScrollReveal>

                            <ScrollReveal direction="right" delay={0.12}>
                                <motion.div
                                    whileHover={{ y: -8 }}
                                    transition={{ duration: 0.3 }}
                                    className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface-card p-8 sm:p-10"
                                >
                                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-secondary/10 blur-3xl transition duration-500 group-hover:bg-secondary/20" />

                                    <div className="relative">
                                        <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition duration-300 group-hover:scale-110 group-hover:bg-secondary group-hover:text-[#081426]">
                                            <Globe2 size={31} />
                                        </div>

                                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                                            Our Mission
                                        </p>

                                        <h3 className="text-2xl font-black text-foreground sm:text-3xl">
                                            Skills for the Real World
                                        </h3>

                                        <p className="mt-5 leading-8 text-muted">
                                            To promote accessible, engaging and practical learning
                                            experiences that help learners build confidence,
                                            professional abilities and a foundation for lifelong growth.
                                        </p>

                                        <div className="mt-8 flex items-center gap-2 text-sm font-bold text-secondary">
                                            <Star size={16} />
                                            Learn with purpose
                                        </div>
                                    </div>
                                </motion.div>
                            </ScrollReveal>

                        </div>
                    </div>
                </section>

                {/* ================= CORE VALUES ================= */}
                <section className="container-width py-24 lg:py-32">
                    <ScrollReveal>
                        <div className="mx-auto mb-16 max-w-2xl text-center">
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                                What Guides Us
                            </p>
                            <h2 className="text-3xl font-black text-foreground sm:text-5xl">
                                Our Core Values
                            </h2>
                            <p className="mt-5 leading-8 text-muted">
                                The principles that shape a positive and purposeful learning experience.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <ScrollReveal key={item.title} delay={index * 0.08}>
                                    <motion.div
                                        whileHover={{ y: -9 }}
                                        transition={{ duration: 0.25 }}
                                        className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
                                    >
                                        <span className="absolute right-5 top-4 text-5xl font-black text-foreground/[0.045]">
                                            {item.number}
                                        </span>

                                        <div className="relative mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition duration-300 group-hover:rotate-6 group-hover:bg-primary group-hover:text-white">
                                            <Icon size={27} />
                                        </div>

                                        <h3 className="text-xl font-bold text-foreground">
                                            {item.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-7 text-muted">
                                            {item.description}
                                        </p>

                                        <div className="mt-7 h-1 w-10 rounded-full bg-primary/30 transition-all duration-500 group-hover:w-20 group-hover:bg-primary" />
                                    </motion.div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </section>

                {/* ================= LEARNING EXPERIENCE ================= */}
                <section className="relative overflow-hidden border-y border-border bg-surface py-24 lg:py-28">
                    <div className="container-width">
                        <div className="grid items-end gap-8 lg:grid-cols-2">
                            <ScrollReveal direction="left">
                                <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                                    The Learning Experience
                                </p>
                                <h2 className="text-3xl font-black leading-tight text-foreground sm:text-5xl">
                                    More Than Just
                                    <span className="block text-primary">
                                        a Classroom.
                                    </span>
                                </h2>
                            </ScrollReveal>

                            <ScrollReveal direction="right">
                                <p className="max-w-xl leading-8 text-muted lg:ml-auto">
                                    Learning is about building the confidence and capabilities
                                    to take the next step. Develop the skills, mindset and
                                    knowledge that help you move forward.
                                </p>
                            </ScrollReveal>
                        </div>

                        <div className="mt-14 grid gap-6 md:grid-cols-3">
                            {learningPoints.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <ScrollReveal key={item.number} delay={index * 0.1}>
                                        <motion.div
                                            whileHover={{ y: -8 }}
                                            transition={{ duration: 0.3 }}
                                            className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface-card p-8"
                                        >
                                            <span className="absolute right-6 top-3 text-7xl font-black text-foreground/[0.045]">
                                                {item.number}
                                            </span>

                                            <div className="relative mb-9 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition duration-300 group-hover:scale-110 group-hover:bg-secondary group-hover:text-[#081426]">
                                                <Icon size={27} />
                                            </div>

                                            <h3 className="text-xl font-bold text-foreground">
                                                {item.title}
                                            </h3>

                                            <p className="mt-4 text-sm leading-7 text-muted">
                                                {item.description}
                                            </p>

                                            <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                                                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                                                    Learning pathway
                                                </span>
                                                <ArrowRight
                                                    size={18}
                                                    className="text-secondary transition-transform duration-300 group-hover:translate-x-2"
                                                />
                                            </div>
                                        </motion.div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
