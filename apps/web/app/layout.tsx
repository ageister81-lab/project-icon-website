import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project-icon | Autonomous SaaS Data & Work Relocation Engine",
  description:
    "Connect source and target platforms. Project-icon automatically builds, provisions, maps schemas, and migrates work data with zero manual mapping.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen selection:bg-cyan-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
