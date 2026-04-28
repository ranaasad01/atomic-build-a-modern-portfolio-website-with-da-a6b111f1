"use client";

import { useRef, useEffect, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { skills } from "@/lib/data";

const categories = ["Frontend", "Backend", "Tools & DevOps"] as const;

const categoryColors: Record<string, string> = {
  Frontend: "#6366f1",
  Backend: "#8b5cf6",
  "Tools & DevOps": "#06b6d4",
};

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="text-xs text-slate-500">{level}%</span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ background: "rgba(51, 65, 85, 0.6)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? level + "%" : "0%",
            background: "linear-gradient(90deg, " + color + ", " + color + "99)",
            transitionDelay: "0ms",
          }}
        />
      </div>
    </div>
  );
}

const techBadges = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis",
  "Docker", "AWS", "GraphQL", "Python", "Tailwind CSS", "Prisma",
  "Kubernetes", "GitHub Actions", "Figma", "Vitest",
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(circle at 70% 50%, #6366f1 0%, transparent 60%)",
        }}
      />
      <div className="container-max relative z-10">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">
              Skills
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/50 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-100">
            Technologies I work with
          </h2>
          <p className="text-slate-400 text-lg mb-16 max-w-2xl">
            A curated set of tools and technologies I&apos;ve used to build production systems,
            from pixel-perfect UIs to distributed backends.
          </p>
        </ScrollReveal>

        {/* Skill bars by category */}
        <div className="grid md:grid-cols-3 gap-10 mb-20">
          {categories.map((cat, catIdx) => {
            const catSkills = skills.filter((s) => s.category === cat);
            const color = categoryColors[cat];
            return (
              <ScrollReveal key={cat} delay={catIdx * 150}>
                <div
                  className="p-6 rounded-2xl h-full"
                  style={{
                    background: "rgba(30, 41, 59, 0.5)",
                    border: "1px solid rgba(99, 102, 241, 0.12)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: color }}
                    />
                    <h3 className="font-semibold text-slate-200">{cat}</h3>
                  </div>
                  <div className="space-y-5">
                    {catSkills.map((skill, i) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        color={color}
                        delay={catIdx * 150 + i * 80}
                      />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Tech badges */}
        <ScrollReveal>
          <h3 className="text-lg font-semibold text-slate-300 mb-6 text-center">
            Also familiar with
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((tech, i) => (
              <ScrollReveal key={tech} delay={i * 40} direction="none">
                <span
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 cursor-default"
                  style={{
                    background: "rgba(99, 102, 241, 0.1)",
                    border: "1px solid rgba(99, 102, 241, 0.25)",
                    color: "#a5b4fc",
                  }}
                >
                  {tech}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
