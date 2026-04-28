"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Mail, MapPin, Send, Github, Linkedin, Twitter, Check, AlertCircle } from "lucide-react";
import { socialLinks } from "@/lib/data";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field: keyof FormState) =>
    "w-full px-4 py-3 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-all duration-200 " +
    (errors[field]
      ? "border-red-500/50 focus:border-red-500"
      : "border-slate-700/50 focus:border-indigo-500/70");

  const inputStyle = {
    background: "rgba(15, 23, 42, 0.6)",
    border: "1px solid rgba(51, 65, 85, 0.6)",
  };

  return (
    <section id="contact" className="section-padding relative">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 80%, #6366f1 0%, transparent 60%)",
        }}
      />
      <div className="container-max relative z-10">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase">
              Contact
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/50 to-transparent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-100">
            Let&apos;s work together
          </h2>
          <p className="text-slate-400 text-lg mb-16 max-w-2xl">
            Have a project in mind or just want to say hi? My inbox is always open.
            I&apos;ll get back to you within 24 hours.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Info */}
          <ScrollReveal direction="right" className="md:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-slate-200 mb-4">Get in touch</h3>
                <div className="space-y-4">
                  <a
                    href={"mailto:" + socialLinks.email}
                    className="flex items-center gap-3 text-slate-400 hover:text-indigo-400 transition-colors duration-200 group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                      style={{ background: "rgba(99, 102, 241, 0.15)" }}
                    >
                      <Mail size={18} className="text-indigo-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Email</div>
                      <div className="text-sm">{socialLinks.email}</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 text-slate-400">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: "rgba(99, 102, 241, 0.15)" }}
                    >
                      <MapPin size={18} className="text-indigo-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Location</div>
                      <div className="text-sm">San Francisco, CA (Remote OK)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-widest">
                  Social
                </h3>
                <div className="flex gap-3">
                  {[
                    { href: socialLinks.github, icon: Github, label: "GitHub" },
                    { href: socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
                    { href: socialLinks.twitter, icon: Twitter, label: "Twitter" },
                  ].map(({ href, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:scale-110 transition-all duration-200"
                      style={{
                        background: "rgba(30, 41, 59, 0.6)",
                        border: "1px solid rgba(99, 102, 241, 0.15)",
                      }}
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              <div
                className="p-5 rounded-2xl"
                style={{
                  background: "rgba(99, 102, 241, 0.08)",
                  border: "1px solid rgba(99, 102, 241, 0.2)",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-medium text-slate-300">Available for work</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Currently accepting freelance projects and full-time opportunities.
                  Response time: within 24 hours.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="left" delay={150} className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl space-y-5"
              style={{
                background: "rgba(30, 41, 59, 0.5)",
                border: "1px solid rgba(99, 102, 241, 0.12)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass("name")}
                    style={inputStyle}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass("email")}
                    style={inputStyle}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Project inquiry, collaboration, etc."
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className={inputClass("subject")}
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2">
                  Message *
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project or just say hello..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={inputClass("message") + " resize-none"}
                  style={inputStyle}
                />
                {errors.message && (
                  <p className="text-xs text-red-400 mt-1">{errors.message}</p>
                )}
              </div>

              {/* Status messages */}
              {status === "success" && (
                <div
                  className="flex items-center gap-3 p-4 rounded-xl text-sm text-green-400"
                  style={{ background: "rgba(34, 197, 94, 0.1)", border: "1px solid rgba(34, 197, 94, 0.2)" }}
                >
                  <Check size={16} />
                  Message sent! I&apos;ll get back to you within 24 hours.
                </div>
              )}
              {status === "error" && (
                <div
                  className="flex items-center gap-3 p-4 rounded-xl text-sm text-red-400"
                  style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)" }}
                >
                  <AlertCircle size={16} />
                  Something went wrong. Please try again or email me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
