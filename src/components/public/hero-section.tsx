
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    Lightbulb,
    Sparkles,
    Users,
    Code2,
    Laptop,
    Award,
    Globe2,
} from "lucide-react";

const rotatingWords = [
    "Your Future.",
    "Your Career.",
    "Your Dreams.",
    "Your Success.",
];

const floatingItems = [
    {
        icon: GraduationCap,
        label: "Learn & Grow",
        position: "left-[1%] top-[12%]",
        duration: 5.2,
        delay: 0,
    },
    {
        icon: BookOpen,
        label: "Practical Learning",
        position: "right-[-1%] top-[27%]",
        duration: 6.1,
        delay: 0.5,
    },
    {
        icon: Users,
        label: "Student Community",
        position: "left-[-2%] bottom-[25%]",
        duration: 5.7,
        delay: 1,
    },
    {
        icon: Laptop,
        label: "Digital Skills",
        position: "right-[2%] bottom-[12%]",
        duration: 6.5,
        delay: 0.8,
    },
    {
        icon: Award,
        label: "Personal Growth",
        position: "left-[25%] top-[-4%]",
        duration: 5.5,
        delay: 1.2,
    },
    {
        icon: Globe2,
        label: "New Opportunities",
        position: "right-[25%] top-[-5%]",
        duration: 6.3,
        delay: 0.3,
    },
];

const particles = Array.from({ length: 18 }, (_, index) => ({
    id: index,
    left: `${(index * 37 + 9) % 100}%`,
    top: `${(index * 53 + 13) % 100}%`,
    duration: 5 + (index % 5),
    delay: (index % 6) * 0.4,
}));

export default function HeroSection() {
    const [displayText, setDisplayText] = useState("");
    const wordIndex = useRef(0);
    const characterIndex = useRef(0);
    const deleting = useRef(false);
    const pauseTicks = useRef(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            const currentWord = rotatingWords[wordIndex.current];

            if (pauseTicks.current > 0) {
                pauseTicks.current -= 1;
                return;
            }

            if (!deleting.current) {
                characterIndex.current += 1;
                setDisplayText(currentWord.slice(0, characterIndex.current));

                if (characterIndex.current >= currentWord.length) {
                    deleting.current = true;
                    pauseTicks.current = 18;
                }
            } else {
                characterIndex.current -= 1;
                setDisplayText(currentWord.slice(0, characterIndex.current));

                if (characterIndex.current <= 0) {
                    deleting.current = false;
                    wordIndex.current =
                        (wordIndex.current + 1) % rotatingWords.length;
                    pauseTicks.current = 5;
                }
            }
        }, 100);

        return () => window.clearInterval(interval);
    }, []);

    return (
        <section className="relative isolate min-h-[760px] overflow-hidden bg-[#081426] text-white lg:min-h-[820px]">
            {/* Background video */}
            <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=85"
                aria-hidden="true"
            >
                <source src="/videos/cat-campus.mp4" type="video/mp4" />
            </video>

            {/* Video overlays */}
            <div className="absolute inset-0 bg-[#071426]/75" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/80 to-[#071426]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-[#071426]/30" />

            {/* Animated background glows */}
            <motion.div
                className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-[130px]"
                animate={{
                    x: [0, 65, 0],
                    y: [0, 35, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
                className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-400/15 blur-[130px]"
                animate={{
                    x: [0, -65, 0],
                    y: [0, -35, 0],
                    scale: [1.1, 0.9, 1.1],
                }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating particles */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {particles.map((particle) => (
                    <motion.span
                        key={particle.id}
                        className="absolute h-1.5 w-1.5 rounded-full bg-cyan-200/70 shadow-[0_0_15px_rgba(103,232,249,.8)]"
                        style={{
                            left: particle.left,
                            top: particle.top,
                        }}
                        animate={{
                            y: [0, -35, 0],
                            opacity: [0.2, 0.9, 0.2],
                            scale: [0.7, 1.3, 0.7],
                        }}
                        transition={{
                            duration: particle.duration,
                            delay: particle.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <div className="container-width relative z-10 grid min-h-[760px] items-center gap-16 py-24 lg:min-h-[820px] lg:grid-cols-[1.05fr_.95fr]">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="relative z-20 max-w-3xl"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                        className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold tracking-[0.15em] text-cyan-100 backdrop-blur-xl sm:text-sm"
                    >
                        <Sparkles size={16} className="text-cyan-300" />
                        EDUCATION FOR A CHANGING WORLD
                    </motion.div>

                    <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
                        Develop Skills.
                        <span className="mt-3 block text-white">
                            Build{" "}
                            <span className="gradient-text-hero">
                                {displayText}
                                <span className="typing-cursor">|</span>
                            </span>
                        </span>
                    </h1>

                    <p className="mt-8 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
                        Practical learning, professional training and career-focused
                        education for the opportunities of tomorrow.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="/courses"
                            className="group inline-flex items-center gap-3 rounded-xl bg-cyan-300 px-6 py-4 text-sm font-extrabold text-[#071426] shadow-[0_12px_35px_rgba(34,211,238,.22)] transition duration-300 hover:-translate-y-1 hover:bg-cyan-200"
                        >
                            Explore Our Courses
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="admissions"
                            className="inline-flex items-center gap-3 rounded-xl border border-white/40 bg-[#10233b]/80 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:bg-[#193b5d]"
                        >
                            Apply for Admission
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-x-9 gap-y-5 border-t border-white/20 pt-7">
                        <div>
                            <p className="text-sm font-bold text-white">
                                Practical Learning
                            </p>
                            <p className="mt-1 text-xs text-white/60">
                                Skills for real opportunities
                            </p>
                        </div>

                        <div>
                            <p className="text-sm font-bold text-white">
                                Student Focused
                            </p>
                            <p className="mt-1 text-xs text-white/60">
                                Learn, collaborate and grow
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Floating visual panel */}
                <div className="relative mx-auto hidden h-[520px] w-full max-w-[570px] lg:block">
                    <motion.div
                        className="absolute left-[16%] top-[14%] h-[360px] w-[360px] rounded-full border border-cyan-200/20"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                    />

                    <motion.div
                        className="absolute left-[22%] top-[20%] h-[310px] w-[310px] rounded-full border border-white/10"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                    />

                    <motion.div
                        className="absolute left-1/2 top-1/2 flex h-56 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-[0_0_100px_rgba(34,211,238,.2)] backdrop-blur-2xl"
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="text-center">
                            <GraduationCap
                                size={76}
                                strokeWidth={1.2}
                                className="mx-auto text-cyan-200"
                            />
                            <p className="mt-3 text-sm font-bold text-white">
                                Your Future Starts Here
                            </p>
                        </div>
                    </motion.div>

                    {floatingItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.label}
                                className={`absolute ${item.position} z-20 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#10233b]/85 px-4 py-3 shadow-2xl backdrop-blur-xl`}
                                animate={{
                                    y: [0, -13, 0],
                                    rotate: [0, 1.5, 0, -1.5, 0],
                                }}
                                transition={{
                                    duration: item.duration,
                                    delay: item.delay,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/15 text-cyan-200">
                                    <Icon size={21} />
                                </div>
                                <span className="whitespace-nowrap text-xs font-bold text-white">
                                    {item.label}
                                </span>
                            </motion.div>
                        );
                    })}

                    <motion.div
                        className="absolute bottom-0 left-[25%] z-20 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#10233b]/90 px-5 py-4 shadow-2xl backdrop-blur-xl"
                        animate={{ y: [0, 9, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/15 text-cyan-200">
                            <Code2 size={22} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-white">Build Your Skills</p>
                            <p className="mt-1 text-[11px] text-white/60">
                                Learn. Practice. Grow.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 z-20 flex justify-center pb-5">
                <motion.div
                    className="flex flex-col items-center gap-2 text-white/65"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
                        Scroll to explore
                    </span>
                    <div className="h-8 w-5 rounded-full border border-white/50 p-1">
                        <motion.div
                            className="mx-auto h-1.5 w-1.5 rounded-full bg-cyan-200"
                            animate={{ y: [0, 13, 0], opacity: [1, 0.3, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
