
"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ReactNode } from "react";

interface ThemeProviderProps {
    children: ReactNode;
}

export default function ThemeProvider({
    children,
}: ThemeProviderProps) {
    return (
        <NextThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            storageKey="cat-college-theme"
            disableTransitionOnChange={false}
        >
            {children}
        </NextThemeProvider>
    );
}
