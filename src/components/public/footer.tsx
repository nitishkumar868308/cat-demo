
import Link from "next/link";
import {
    ArrowUpRight,
    GraduationCap,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

import ScrollReveal from "@/components/public/scroll-reveal";

const footerLinks = {
    explore: [
        { label: "Home", href: "/" },
        { label: "About CAT", href: "/#about" },
        { label: "Programmes", href: "/#programmes" },
        { label: "Admissions", href: "/#admissions" },
    ],
    portals: [
        { label: "Student Portal", href: "/login" },
        { label: "Staff Portal", href: "/login" },
        { label: "Admin Portal", href: "/login" },
    ],
};

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-border bg-surface">
            <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />

            <div className="container-width relative z-10 py-16 lg:py-20">
                <div className="grid gap-12 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                                <GraduationCap size={27} />
                            </div>

                            <div>
                                <p className="font-extrabold tracking-wide text-foreground">
                                    COLLEGE OF ADVANCED
                                </p>
                                <p className="text-xs font-bold tracking-[0.2em] text-secondary">
                                    TECHNOLOGY · KENYA
                                </p>
                            </div>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
                            Develop skills, build knowledge and explore opportunities for
                            your future. Your learning journey starts here.
                        </p>

                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <h3 className="text-sm font-extrabold text-foreground">
                            Explore
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {footerLinks.explore.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-muted transition hover:text-primary"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <h3 className="text-sm font-extrabold text-foreground">
                            Portals
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {footerLinks.portals.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
                                    >
                                        {item.label}
                                        <ArrowUpRight size={13} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </ScrollReveal>

                    <ScrollReveal delay={0.3}>
                        <h3 className="text-sm font-extrabold text-foreground">
                            Contact Information
                        </h3>

                        <div className="mt-6 space-y-5">
                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="mt-0.5 shrink-0 text-secondary" />
                                <p className="text-sm leading-6 text-muted">
                                    Kenya
                                </p>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail size={18} className="mt-0.5 shrink-0 text-secondary" />
                                <p className="text-sm leading-6 text-muted">
                                    Official email to be confirmed
                                </p>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone size={18} className="mt-0.5 shrink-0 text-secondary" />
                                <p className="text-sm leading-6 text-muted">
                                    Official phone number to be confirmed
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>

                <div className="my-12 h-px bg-border" />

                <ScrollReveal>
                    <div className="flex flex-col justify-between gap-4 text-xs text-muted sm:flex-row sm:items-center">
                        <p>
                            © 2026 College of Advanced Technology.
                            All rights reserved.
                        </p>

                        <p className="font-medium">
                            Learn · Develop · Progress
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </footer>
    );
}
