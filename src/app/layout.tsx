
import type { Metadata } from "next";
import "./globals.css";

import ThemeProvider from "@/components/providers/theme-provider";
import { Toaster } from "react-hot-toast";
import DemoDataProvider from "@/components/providers/demo-data-provider";

export const metadata: Metadata = {
  title: {
    default: "College of Advanced Technology | Kenya",
    template: "%s | College of Advanced Technology",
  },
  description:
    "Explore professional training, practical learning and career-focused education at College of Advanced Technology, Kenya.",
  applicationName: "College of Advanced Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <DemoDataProvider>
            {children}
          </DemoDataProvider>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "var(--surface-card)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
