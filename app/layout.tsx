import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arif Rahman | QA Automation Engineer",
  description: "Software QA Automation Engineer specializing in Playwright, TypeScript, API Testing, and Performance Testing.",
  keywords: ["QA Automation Engineer","Playwright","TypeScript","API Testing","JMeter"],
  authors: [{ name: "Arif Rahman" }],
  openGraph: {
    title: "Arif Rahman | QA Automation Engineer",
    description: "Building reliable software through intelligent test automation.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎭</text></svg>" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
