"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "@/lib/data";

const roles = ["Full-Stack Engineer", "UI Craftsman", "Open Source Contributor", "Systems Architect"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 35);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background glows */}
      <div
        className="hero-glow"
        style={{
          width: "600px",
          height: "600px",
          background: "#6366f1",
          top: "-100px",
          right: "-100px",
        }}
      />
      <div
        className="hero-glow"
        style={{
          width: "400px",
          height: "400px",
          background: "#a5b4fc",
          bottom: "100px",
          left: "-80px",
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 lg:px-16 pt-24 pb-16">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(30px)",
            transition: "opacity 700ms ease, transform 700ms ease",
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for new opportunities
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-slate-100">
            Hi, I&apos;m{" "}
            <span className="gradient-text">Alex</span>
            <br />
            <span className="text-slate-300 text-4xl md:text-5xl font-bold">
              {displayed}
              <span className="inline-block w-0.5 h-10 md:h-12 bg-indigo-400 ml-1 align-middle animate-pulse" />
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "none" : "translateY(20px)",
              transition: "opacity 700ms ease 200ms, transform 700ms ease 200ms",
            }}
          >
            I build fast, accessible, and beautiful digital products — from pixel-perfect UIs
            to scalable backend systems. Passionate about developer experience and open source.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 mb-16"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "none" : "translateY(20px)",
              transition: "opacity 700ms ease 350ms, transform 700ms ease 350ms",
            }}
          >
            <button onClick={scrollToProjects} className="btn-primary">
              View My Work
              <ArrowRight size={16} />
            </button>
            <button onClick={scrollToContact} className="btn-secondary">
              <Mail size={16} />
              Get In Touch
            </button>
          </div>

          {/* Social links */}
          <div
            className="flex items-center gap-6"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 700ms ease 500ms",
            }}
          >
            <span className="text-sm text-slate-500">Find me on</span>
            <div className="flex items-center gap-4">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-indigo-400 transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-indigo-400 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={"mailto:" + socialLinks.email}
                className="text-slate-400 hover:text-indigo-400 transition-colors duration-200"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-6 mt-20 max-w-lg"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(20px)",
            transition: "opacity 700ms ease 600ms, transform 700ms ease 600ms",
          }}
        >
          {[
            { value: "5+", label: "Years Experience" },
            { value: "40+", label: "Projects Shipped" },
            { value: "12k+", label: "GitHub Stars" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-extrabold gradient-text">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-indigo-500/50 to-transparent" />
      </div>
    </section>
  );
}
