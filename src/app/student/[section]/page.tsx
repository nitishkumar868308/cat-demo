import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StudentWorkspace from "@/components/student/student-workspace";

export const metadata: Metadata = {
    title: "Student Portal | CAT",
    description: "College of Advanced Technology Student Portal",
};

const sections = [
    "courses",
    "attendance",
    "timetable",
    "assignments",
    "results",
    "fees",
    "resources",
    "announcements",
    "profile",
    "settings",
] as const;

type Section = (typeof sections)[number];

export function generateStaticParams() {
    return sections.map((section) => ({
        section,
    }));
}

export default async function StudentSectionPage({
    params,
}: {
    params: Promise<{ section: string }>;
}) {
    const { section } = await params;

    if (!sections.includes(section as Section)) {
        notFound();
    }

    return <StudentWorkspace section={section as Section} />;
}