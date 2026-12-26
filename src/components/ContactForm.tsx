"use client";

import { useEffect, useState } from "react";
import { inquiryTopics, site } from "@/lib/site";
import Icon from "./Icon";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-wh-blue focus:ring-4 focus:ring-blue-100/80";

export default function ContactForm() {
  const [topic, setTopic] = useState<string>("product");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search)
      .get("topic")
      ?.toLowerCase();
    if (raw === "project") setTopic("project");
    if (raw === "product") setTopic("product");
  }, []);

  const selectedLabel =
    inquiryTopics.find((t) => t.id === topic)?.label ?? "Work Hands";

  const subject = `[${selectedLabel}] Message from ${name || "Website Visitor"}`;
  const body = `Name: ${name}\nEmail: ${email}\nTopic: ${selectedLabel}\n\n${message}`;
  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${site.email}\nSubject: ${subject}\n\n${body}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Icon name="check" className="h-5 w-5" strokeWidth={2.4} />
        </span>
        <h3 className="mt-4 text-xl font-semibold text-ink">Ready to send</h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Open your email app pre-filled with your message, or copy it below.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-wh-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-wh-blue"
          >
            <Icon name="mail" className="h-4 w-4" />
            Open email app
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-surface"
          >
            <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-3 py-3 text-sm font-medium text-slate-500 hover:text-ink"
          >
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-9"
    >
      <div className="flex flex-wrap gap-2">
        {inquiryTopics.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTopic(item.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              topic === item.id
                ? "bg-wh-navy text-white"
                : "bg-surface text-slate-600 hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-ink">
          Name
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={fieldClass}
          />
        </label>
        <label className="block text-xs font-semibold text-ink">
          Email
          <input
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="mt-4 block text-xs font-semibold text-ink">
        Message
        <textarea
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          className={fieldClass}
        />
      </label>

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-rose-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-wh-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-wh-blue"
      >
        Send message
        <Icon name="arrow" className="h-4 w-4" />
      </button>
    </form>
  );
}
