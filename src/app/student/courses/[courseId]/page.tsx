import type { Metadata } from "next";
import StudentWorkspace from "@/components/student/student-workspace";

export const metadata: Metadata = {
    title: "Course Details | CAT Student Portal",
};

export default async function CourseDetailsPage({
    params,
}: {
    params: Promise<{ courseId: string }>;
}) {
    const { courseId } = await params;

    return (
        <StudentWorkspace
            section="courses"
            courseId={courseId}
        />
    );
}