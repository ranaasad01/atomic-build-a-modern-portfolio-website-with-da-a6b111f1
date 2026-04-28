import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";
import { socialLinks, navLinks } from "@/lib/data";

export const metadata: Metadata = {
  title: "Alex Dev — Full-Stack Engineer & UI Craftsman",
  description:
    "Personal portfolio of Alex Dev — a full-stack engineer specializing in React, Next.js, and scalable backend systems. Available for freelance and full-time opportunities.",
  keywords: ["portfolio", "full-stack", "react", "nextjs", "typescript", "developer"],
  authors: [{ name: "Alex Dev" }],
  openGraph: {
    title: "Alex Dev — Full-Stack Engineer",
    description: "Building beautiful, performant web experiences.",
    type: "website",
  },
};

function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { href: socialLinks.github, icon: Github, label: "GitHub" },
    { href: socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: socialLinks.twitter, icon: Twitter, label: "Twitter" },
    { href: "mailto:" + socialLinks.email, icon: Mail, label: "Email" },
  ];
  return (
    <footer className="relative border-t" style={{ borderColor: "rgba(99,102,241,0.15)" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <Link href="/" className="text-xl font-bold gradient-text">alex.dev</Link>
            <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-xs">
              Full-stack engineer crafting beautiful, performant web experiences.
              Available for freelance and full-time opportunities.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-slate-500 hover:text-indigo-400 transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-widest">Connect</h4>
            <div className="flex gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-400 transition-all duration-200"
                  style={{ background: "rgba(30,41,59,0.6)", border: "1px solid rgba(99,102,241,0.12)" }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600"
          style={{ borderTop: "1px solid rgba(99,102,241,0.1)" }}>
          <p className="flex items-center gap-1.5">
            &copy; {year} Alex Dev. Built with <Heart size={12} className="text-red-500 fill-red-500" /> using Next.js &amp; Tailwind CSS.
          </p>
          <p className="text-xs">Designed &amp; developed by Alex Dev</p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
