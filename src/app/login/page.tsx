import type { Metadata } from "next";
import LoginForm from "@/components/auth/login-form";

export const instant = false;

export const metadata: Metadata = {
    title: "Portal Login",
    description: "Sign in to your College of Advanced Technology portal.",
};

export default function LoginPage() {
    return <LoginForm />;
}