"use client";

import Link from "next/link";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

const projectColors: Record<string, string> = {
  "nexus-dashboard": "from-indigo-600 to-violet-600",
  "aurora-ui": "from-pink-500 to-rose-500",
  "orbit-cms": "from-cyan-500 to-blue-600",
  "pulse-finance": "from-emerald-500 to-teal-600",
  "stellar-deploy": "from-amber-500 to-orange-600",
  "echo-chat": "from-purple-500 to-indigo-600",
};

const projectEmojis: Record<string, string> = {
  "nexus-dashboard": "📊",
  "aurora-ui": "🎨",
  "orbit-cms": "🌐",
  "pulse-finance": "💰",
  "stellar-deploy": "🚀",
  "echo-chat": "💬",
};

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const gradient = projectColors[project.slug] || "from-indigo-600 to-violet-600";
  const emoji = projectEmojis[project.slug] || "⚡";

  return (
    <div
      className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col"
      style={{
        background: "rgba(30, 41, 59, 0.6)",
        border: "1px solid rgba(99, 102, 241, 0.12)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(165,180,252,0.04))",
          border: "1px solid rgba(99, 102, 241, 0.3)",
        }}
      />

      {/* Thumbnail */}
      <div
        className={"relative h-48 flex items-center justify-center bg-gradient-to-br " + gradient}
        style={{ flexShrink: 0 }}
      >
        <span className="text-6xl">{emoji}</span>
        {featured && (
          <div
            className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold text-white"
            style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)" }}
          >
            ⭐ Featured
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-900/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-300 transition-colors duration-200">
            {project.title}
          </h3>
          <span className="text-xs text-slate-500 shrink-0 mt-1">{project.year}</span>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-xs font-medium"
              style={{
                background: "rgba(99, 102, 241, 0.1)",
                color: "#a5b4fc",
                border: "1px solid rgba(99, 102, 241, 0.2)",
              }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2.5 py-1 rounded-full text-xs text-slate-500">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-700/50">
          <Link
            href={"/projects/" + project.slug}
            className="flex items-center gap-1.5 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
          >
            Details
            <ArrowRight size={14} />
          </Link>
          <div className="flex items-center gap-3 ml-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-100 transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-indigo-400 transition-colors duration-200"
                aria-label="Live demo"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
