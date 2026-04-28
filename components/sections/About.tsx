"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { Download, MapPin, Coffee, Code2, Sparkles } from "lucide-react";

const highlights = [
  { icon: Code2, label: "5+ years", sub: "Professional experience" },
  { icon: Coffee, label: "40+ projects", sub: "Shipped to production" },
  { icon: Sparkles, label: "Open source", sub: "12k+ GitHub stars" },
  { icon: MapPin, label: "San Francisco", sub: "Available remotely" },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-max">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">
              About Me
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/50 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-16 text-slate-100">
            Crafting digital experiences
            <br />
            <span className="gradient-text">with purpose</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Profile image */}
          <ScrollReveal direction="right" delay={100}>
            <div className="relative mx-auto md:mx-0 w-72 h-72 md:w-80 md:h-80">
              {/* Decorative rings */}
              <div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #a5b4fc)",
                  transform: "rotate(6deg)",
                  opacity: 0.3,
                }}
              />
              <div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #a5b4fc, #6366f1)",
                  transform: "rotate(3deg)",
                  opacity: 0.2,
                }}
              />
              {/* Avatar placeholder */}
              <div
                className="relative w-full h-full rounded-2xl overflow-hidden flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                }}
              >
                <div className="text-center">
                  <div
                    className="w-28 h-28 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl font-bold"
                    style={{ background: "linear-gradient(135deg, #6366f1, #a5b4fc)" }}
                  >
                    A
                  </div>
                  <p className="text-slate-400 text-sm">Alex Dev</p>
                  <p className="text-indigo-400 text-xs mt-1">Full-Stack Engineer</p>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl text-sm font-semibold text-white"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #818cf8)",
                  boxShadow: "0 8px 24px rgba(99, 102, 241, 0.4)",
                }}
              >
                Open to work ✨
              </div>
            </div>
          </ScrollReveal>

          {/* Bio */}
          <ScrollReveal direction="left" delay={200}>
            <div className="space-y-6">
              <p className="text-slate-300 text-lg leading-relaxed">
                I&apos;m a full-stack engineer with over 5 years of experience building
                products that people love. I specialize in React and Next.js on the frontend,
                and Node.js, Python, and PostgreSQL on the backend.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My journey started with a Computer Science degree from UC Berkeley, followed
                by roles at two YC-backed startups where I led frontend architecture and
                shipped features used by hundreds of thousands of users. Today, I take on
                freelance projects and contribute to open source in my spare time.
              </p>
              <p className="text-slate-400 leading-relaxed">
                When I&apos;m not coding, you&apos;ll find me hiking in the Bay Area, experimenting
                with espresso recipes, or reading about distributed systems and programming
                language theory.
              </p>

              <div className="pt-4">
                <a
                  href="/resume.pdf"
                  className="btn-primary inline-flex"
                  download
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.label} delay={i * 100}>
              <div
                className="p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "rgba(30, 41, 59, 0.6)",
                  border: "1px solid rgba(99, 102, 241, 0.15)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <item.icon size={24} className="text-indigo-400 mx-auto mb-3" />
                <div className="text-xl font-bold text-slate-100">{item.label}</div>
                <div className="text-xs text-slate-500 mt-1">{item.sub}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
