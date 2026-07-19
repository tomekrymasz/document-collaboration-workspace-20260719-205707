import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "CollabSpace - Multi-tenant Document Platform",
  description: "Secure production document collaboration hub.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
