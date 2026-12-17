import type { Metadata } from "next";
import StudentWorkspace from "@/components/student/student-workspace";

export const metadata: Metadata = {
    title: "Student Dashboard | CAT",
};

export default function StudentPage() {
    return <StudentWorkspace section="overview" />;
}