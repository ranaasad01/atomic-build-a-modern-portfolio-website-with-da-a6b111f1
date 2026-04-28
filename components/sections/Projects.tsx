"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const filters = ["All", "Featured", "2024", "2023", "2022"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = projects.filter((p) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Featured") return p.featured;
    return String(p.year) === activeFilter;
  });

  return (
    <section id="projects" className="section-padding relative">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(circle at 30% 50%, #a5b4fc 0%, transparent 60%)",
        }}
      />
      <div className="container-max relative z-10">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">
              Projects
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/50 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-100">
            Things I&apos;ve built
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl">
            A selection of projects I&apos;m proud of — from SaaS dashboards to open-source
            libraries and developer tools.
          </p>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                  style={{
                    background: isActive ? "linear-gradient(135deg, #6366f1, #818cf8)" : "rgba(30, 41, 59, 0.6)",
                    color: isActive ? "white" : "#94a3b8",
                    border: isActive ? "1px solid transparent" : "1px solid rgba(99, 102, 241, 0.2)",
                    boxShadow: isActive ? "0 4px 12px rgba(99, 102, 241, 0.3)" : "none",
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 80} direction="up">
              <ProjectCard project={project} featured={project.featured} />
            </ScrollReveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            No projects match this filter.
          </div>
        )}

        {/* CTA */}
        <ScrollReveal delay={200}>
          <div className="text-center mt-16">
            <p className="text-slate-400 mb-4">Want to see more of my work?</p>
            <a
              href="https://github.com/alexdev"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex"
            >
              View GitHub Profile
              <ArrowRight size={16} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
