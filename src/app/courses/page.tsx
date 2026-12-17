
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    BriefcaseBusiness,
    CheckCircle2,
    Clock3,
    Code2,
    GraduationCap,
    Laptop,
    Search,
    X,
    Sparkles,
    Users,
    MonitorPlay,
    Palette,
} from "lucide-react";

import Header from "@/components/public/header";
import Footer from "@/components/public/footer";
import ScrollReveal from "@/components/public/scroll-reveal";

type Course = {
    id: number;
    title: string;
    category: string;
    description: string;
    duration: string;
    mode: string;
    level: string;
    icon: typeof Code2;
    image: string;
    highlights: string[];
};

const categories = [
    "All Programmes",
    "Technology",
    "Business",
    "Creative",
    "Professional Skills",
];

const courses: Course[] = [
    {
        id: 1,
        title: "Computing & Information Technology",
        category: "Technology",
        description:
            "Explore computing concepts, digital systems, software development and modern technology.",
        duration: "Programme duration to be confirmed",
        mode: "Confirm with admissions",
        level: "Programme details available soon",
        icon: Code2,
        image:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",
        highlights: [
            "Computing fundamentals",
            "Software and digital systems",
            "Practical technology learning",
        ],
    },
    {
        id: 2,
        title: "Business & Management",
        category: "Business",
        description:
            "Discover business principles, management practices, leadership and organisational skills.",
        duration: "Programme duration to be confirmed",
        mode: "Confirm with admissions",
        level: "Programme details available soon",
        icon: BriefcaseBusiness,
        image:
            "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
        highlights: [
            "Business fundamentals",
            "Management concepts",
            "Professional communication",
        ],
    },
    {
        id: 3,
        title: "Digital Media & Creative Skills",
        category: "Creative",
        description:
            "Explore digital creativity, visual communication and modern media production.",
        duration: "Programme duration to be confirmed",
        mode: "Confirm with admissions",
        level: "Programme details available soon",
        icon: Palette,
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        highlights: [
            "Creative thinking",
            "Digital communication",
            "Visual content concepts",
        ],
    },
    {
        id: 4,
        title: "Professional Development",
        category: "Professional Skills",
        description:
            "Build workplace readiness, communication abilities and transferable professional skills.",
        duration: "Programme duration to be confirmed",
        mode: "Confirm with admissions",
        level: "Programme details available soon",
        icon: Users,
        image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
        highlights: [
            "Workplace communication",
            "Personal development",
            "Professional readiness",
        ],
    },
    {
        id: 5,
        title: "Digital Technology & Innovation",
        category: "Technology",
        description:
            "Understand emerging technologies and how digital innovation shapes modern industries.",
        duration: "Programme duration to be confirmed",
        mode: "Confirm with admissions",
        level: "Programme details available soon",
        icon: Laptop,
        image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
        highlights: [
            "Digital literacy",
            "Technology awareness",
            "Innovation concepts",
        ],
    },
    {
        id: 6,
        title: "Communication & Leadership",
        category: "Professional Skills",
        description:
            "Develop communication, collaboration and leadership skills for professional environments.",
        duration: "Programme duration to be confirmed",
        mode: "Confirm with admissions",
        level: "Programme details available soon",
        icon: GraduationCap,
        image:
            "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85",
        highlights: [
            "Communication skills",
            "Team collaboration",
            "Leadership fundamentals",
        ],
    },
];

export default function CoursesPage() {
    const [activeCategory, setActiveCategory] =
        useState("All Programmes");

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCourse, setSelectedCourse] =
        useState<Course | null>(null);

    const filteredCourses = useMemo(() => {
        return courses.filter((course) => {
            const matchesCategory =
                activeCategory === "All Programmes" ||
                course.category === activeCategory;

            const query = searchQuery.toLowerCase().trim();

            const matchesSearch =
                course.title.toLowerCase().includes(query) ||
                course.description.toLowerCase().includes(query) ||
                course.category.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    return (
        <>
            <Header />

            <main className="min-h-screen overflow-hidden bg-background text-foreground">
                {/* HERO */}
                <section className="relative flex min-h-[540px] items-center overflow-hidden border-b border-border">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2200&q=90"
                            alt="University campus"
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[#07111f]/85" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#07111f] via-[#07111f]/85 to-[#07111f]/35" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/70 to-transparent" />
                    </div>

                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute right-[12%] top-28 hidden h-52 w-52 rounded-full border border-cyan-300/20 lg:block"
                    />

                    <div className="container-width relative z-10 py-24">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="max-w-3xl"
                        >
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200">
                                <Sparkles size={16} />
                                Discover your learning journey
                            </div>

                            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
                                Explore Programmes.
                                <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                                    Shape Your Future.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                                Discover learning opportunities designed
                                to help you develop knowledge, practical
                                skills and confidence for tomorrow.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <a
                                    href="#programme-list"
                                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:brightness-110"
                                >
                                    Explore Programmes
                                    <ArrowRight size={18} />
                                </a>

                                <Link
                                    href="/admissions"
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    Admissions
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* INTRO */}
                <section className="container-width py-16">
                    <ScrollReveal>
                        <div className="grid gap-10 md:grid-cols-3 md:items-center">
                            <div className="md:col-span-2">
                                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                                    Find your direction
                                </span>

                                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                                    Learning that moves you forward
                                </h2>

                                <p className="mt-5 max-w-2xl leading-8 text-muted">
                                    Explore our programme catalogue and
                                    discover areas of learning that match
                                    your interests and ambitions. Contact
                                    admissions to confirm current programme
                                    availability and entry requirements.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-2xl border border-border bg-surface p-5">
                                    <BookOpen className="mb-3 text-secondary" size={25} />
                                    <p className="text-sm text-muted">Explore</p>
                                    <p className="mt-1 font-bold">Learning areas</p>
                                </div>

                                <div className="rounded-2xl border border-border bg-surface p-5">
                                    <MonitorPlay className="mb-3 text-accent" size={25} />
                                    <p className="text-sm text-muted">Discover</p>
                                    <p className="mt-1 font-bold">Skills & knowledge</p>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </section>

                {/* COURSE LIST */}
                <section
                    id="programme-list"
                    className="scroll-mt-24 border-y border-border bg-surface/40 py-20"
                >
                    <div className="container-width">
                        <ScrollReveal>
                            <div className="mb-10 text-center">
                                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                                    Programme catalogue
                                </span>
                                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                                    Find a programme that inspires you
                                </h2>
                                <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
                                    Search and explore the available sample
                                    learning areas below.
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* SEARCH */}
                        <div className="mx-auto mb-8 max-w-2xl">
                            <div className="flex items-center gap-3 rounded-2xl border border-border bg-background px-5 py-4 shadow-lg shadow-black/5">
                                <Search className="shrink-0 text-muted" size={21} />
                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                    placeholder="Search programmes or categories..."
                                    className="w-full bg-transparent text-foreground outline-none placeholder:text-muted"
                                />

                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        aria-label="Clear search"
                                        className="text-muted hover:text-foreground"
                                    >
                                        <X size={19} />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* FILTERS */}
                        <div className="mb-10 flex flex-wrap justify-center gap-3">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${activeCategory === category
                                            ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                                            : "border-border bg-surface text-muted hover:border-primary hover:text-foreground"
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <p className="mb-6 text-sm text-muted">
                            Showing {filteredCourses.length} programme
                            {filteredCourses.length === 1 ? "" : "s"}
                        </p>

                        {/* CARDS */}
                        <motion.div
                            layout
                            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredCourses.map((course) => {
                                    const Icon = course.icon;

                                    return (
                                        <motion.article
                                            key={course.id}
                                            layout
                                            initial={{ opacity: 0, y: 25 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.3 }}
                                            className="group overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10"
                                        >
                                            <div className="relative h-56 overflow-hidden">
                                                <img
                                                    src={course.image}
                                                    alt={course.title}
                                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                                />

                                                <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/90 via-transparent to-transparent" />

                                                <span className="absolute bottom-4 left-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                                                    {course.category}
                                                </span>

                                                <div className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/20 bg-black/40 text-cyan-200 backdrop-blur-md">
                                                    <Icon size={23} />
                                                </div>
                                            </div>

                                            <div className="p-6">
                                                <h3 className="min-h-[56px] text-xl font-bold leading-snug">
                                                    {course.title}
                                                </h3>

                                                <p className="mt-3 min-h-[75px] text-sm leading-7 text-muted">
                                                    {course.description}
                                                </p>

                                                <div className="my-5 flex flex-wrap gap-4 border-y border-border py-4 text-xs text-muted">
                                                    <span className="flex items-center gap-2">
                                                        <Clock3 size={15} />
                                                        Details on request
                                                    </span>
                                                    <span className="flex items-center gap-2">
                                                        <BookOpen size={15} />
                                                        Learning programme
                                                    </span>
                                                </div>

                                                <button
                                                    onClick={() =>
                                                        setSelectedCourse(course)
                                                    }
                                                    className="flex w-full items-center justify-between rounded-xl border border-border px-5 py-4 text-sm font-semibold transition hover:border-primary hover:bg-primary hover:text-white"
                                                >
                                                    View Programme Details
                                                    <ArrowUpRight size={18} />
                                                </button>
                                            </div>
                                        </motion.article>
                                    );
                                })}
                            </AnimatePresence>
                        </motion.div>

                        {filteredCourses.length === 0 && (
                            <div className="rounded-3xl border border-dashed border-border bg-surface p-14 text-center">
                                <Search className="mx-auto mb-4 text-muted" size={36} />
                                <h3 className="text-xl font-bold">
                                    No programmes found
                                </h3>
                                <p className="mt-2 text-muted">
                                    Try another search term or category.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchQuery("");
                                        setActiveCategory("All Programmes");
                                    }}
                                    className="mt-6 rounded-xl bg-primary px-6 py-3 font-semibold text-white"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA */}
                <section className="container-width py-20">
                    <ScrollReveal>
                        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-8 sm:p-12 lg:p-16">
                            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
                            <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />

                            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                                <div className="max-w-2xl">
                                    <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-secondary">
                                        <Sparkles size={16} />
                                        Your next chapter
                                    </span>

                                    <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
                                        Ready to take the next step?
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted">
                                        Speak with the admissions team to
                                        learn about current programmes,
                                        requirements and application
                                        information.
                                    </p>
                                </div>

                                <Link
                                    href="/#admissions"
                                    className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-primary px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:brightness-110"
                                >
                                    Explore Admissions
                                    <ArrowRight size={19} />
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                </section>

                {/* COURSE MODAL */}
                <AnimatePresence>
                    {selectedCourse && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedCourse(null)}
                            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 20, scale: 0.97 }}
                                onClick={(event) => event.stopPropagation()}
                                className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-background shadow-2xl"
                            >
                                <div className="relative h-56">
                                    <img
                                        src={selectedCourse.image}
                                        alt={selectedCourse.title}
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                                    <button
                                        onClick={() => setSelectedCourse(null)}
                                        aria-label="Close programme details"
                                        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black"
                                    >
                                        <X size={21} />
                                    </button>

                                    <div className="absolute bottom-5 left-6 right-6">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                                            {selectedCourse.category}
                                        </span>
                                        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                            {selectedCourse.title}
                                        </h2>
                                    </div>
                                </div>

                                <div className="p-7 sm:p-9">
                                    <p className="leading-8 text-muted">
                                        {selectedCourse.description}
                                    </p>

                                    <h3 className="mt-7 font-bold">
                                        Learning areas
                                    </h3>

                                    <div className="mt-4 space-y-3">
                                        {selectedCourse.highlights.map(
                                            (item) => (
                                                <div
                                                    key={item}
                                                    className="flex items-center gap-3 text-sm text-muted"
                                                >
                                                    <CheckCircle2
                                                        size={18}
                                                        className="shrink-0 text-secondary"
                                                    />
                                                    {item}
                                                </div>
                                            )
                                        )}
                                    </div>

                                    <div className="mt-7 rounded-2xl border border-border bg-surface p-5">
                                        <p className="text-sm font-semibold">
                                            Programme information
                                        </p>
                                        <p className="mt-2 text-sm leading-6 text-muted">
                                            Duration, delivery mode, fees
                                            and entry requirements should
                                            be confirmed directly with
                                            admissions.
                                        </p>
                                    </div>

                                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                        <Link
                                            href="/admissions"
                                            onClick={() => setSelectedCourse(null)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 font-semibold text-white transition hover:brightness-110"
                                        >
                                            Apply / Enquire
                                            <ArrowRight size={18} />
                                        </Link>

                                        <button
                                            onClick={() => setSelectedCourse(null)}
                                            className="rounded-xl border border-border px-6 py-4 font-semibold transition hover:bg-surface"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            <Footer />
        </>
    );
}
