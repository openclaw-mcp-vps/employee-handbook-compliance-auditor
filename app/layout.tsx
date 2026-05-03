import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Employee Handbook Compliance Auditor",
  description: "AI-powered audits of employee handbooks for legal compliance gaps, missing policies, and outdated language."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="388ad989-0237-44ee-a21a-3cda5717d4f5"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
