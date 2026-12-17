
import type { Metadata } from "next";
import StaffWorkspace from "@/components/staff/staff-workspace";

export const metadata: Metadata = {
    title: "Staff Workspace | College of Advanced Technology",
    description: "Staff academic and administrative workspace.",
};

export default function StaffPage() {
    return <StaffWorkspace />;
}
