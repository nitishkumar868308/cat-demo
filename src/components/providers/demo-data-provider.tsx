
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { initializeDemoData } from "@/data/seed/initialize-demo-data";

interface DemoDataProviderProps {
    children: ReactNode;
}

export default function DemoDataProvider({
    children,
}: DemoDataProviderProps) {
    const [ready, setReady] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        const initialized = initializeDemoData();

        setReady(initialized);
        setError(!initialized);
    }, []);

    if (error) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
                <div className="max-w-md rounded-2xl border border-border bg-surface p-7 text-center">
                    <h1 className="text-xl font-bold">Demo setup unavailable</h1>
                    <p className="mt-3 text-sm text-muted">
                        CAT demo data could not be saved. Please check browser storage
                        permissions and reload the page.
                    </p>
                </div>
            </main>
        );
    }

    if (!ready) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-border border-t-primary" />
                    <p className="mt-4 text-sm text-muted">
                        Preparing your CAT experience...
                    </p>
                </div>
            </main>
        );
    }

    return <>{children}</>;
}
