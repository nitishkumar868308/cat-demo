
import type { Metadata } from "next";
import AdminWorkspace from "@/components/admin/admin-workspace";

export const metadata: Metadata = {
    title: "Admin Dashboard | College of Advanced Technology",
    description: "College of Advanced Technology administration workspace.",
};

export default function AdminPage() {
    return <AdminWorkspace />;
}
