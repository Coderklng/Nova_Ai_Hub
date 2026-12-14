import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://nova-ai-hub-sigma.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NovaAI — Your AI Agent. For Anything.",
    template: "%s | NovaAI",
  },
  description:
    "Plan, research, create and execute — with NovaAI, your all-in-one agentic AI assistant.",
  applicationName: "NovaAI",
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "NovaAI — Your AI Agent. For Anything.",
    description:
      "Plan, research, create and execute — with NovaAI, your all-in-one agentic AI assistant.",
    url: SITE_URL,
    siteName: "NovaAI",
    type: "website",
  },
  verification: {
    google: ["AUeF-Uo5_N8q50uPzSt_083GHFoCg9zRzmaY8z-YCbU"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "96x96", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "NovaAI",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NovaAI",
  alternateName: ["Nova AI", "NovaAI Hub"],
  url: SITE_URL,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
