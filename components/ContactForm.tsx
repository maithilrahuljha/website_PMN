"use client";

import { useState } from "react";
import { ACADEMIC_OPTIONS, COURSE_OPTIONS } from "@/lib/content";

/**
 * Contact form with a privacy-by-design handoff:
 * submissions are composed into a WhatsApp deep-link on the user's own device.
 * No data is sent to (or stored on) this website — no server, no database,
 * no third-party form processor. Honeypot field included as a defense-in-depth
 * measure for any future server-side wiring.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [academic, setAcademic] = useState(ACADEMIC_OPTIONS[0]);
  const [course, setCourse] = useState(COURSE_OPTIONS[0]);
  const [question, setQuestion] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    // Honeypot: real users never fill this hidden field.
    if (honeypot) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanCity = city.trim();

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    // Server-side-grade validation rules applied client-side (no server exists).
    if (!/^[+\d][\d\s-]{7,16}$/.test(cleanPhone)) {
      setError("Please enter a valid phone number (7–16 digits).");
      return;
    }
    if (cleanCity.length < 2) {
      setError("Please enter your city / state.");
      return;
    }

    const lines = [
      "Hello Paramount, I'd like a free counseling call.",
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `City/State: ${cleanCity}`,
      `Academic Status: ${academic}`,
      `Target Course: ${course}`,
    ];
    if (question.trim()) lines.push(`Question: ${question.trim()}`);

    const url =
      "https://wa.me/919829012345?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputCls =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-navy";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot — visually hidden from humans, tempting to bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Do not fill this in
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div>
        <label htmlFor="cf-name" className="mb-1 block text-xs font-bold text-ink">
          Full Name *
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          required
          maxLength={80}
          autoComplete="name"
          className={inputCls}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="cf-phone" className="mb-1 block text-xs font-bold text-ink">
          WhatsApp / Phone *
        </label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          required
          maxLength={20}
          autoComplete="tel"
          inputMode="tel"
          className={inputCls}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="cf-city" className="mb-1 block text-xs font-bold text-ink">
          City / State *
        </label>
        <input
          id="cf-city"
          name="city"
          type="text"
          required
          maxLength={80}
          autoComplete="address-level2"
          className={inputCls}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-academic" className="mb-1 block text-xs font-bold text-ink">
            Academic Status
          </label>
          <select
            id="cf-academic"
            name="academic"
            className={inputCls}
            value={academic}
            onChange={(e) => setAcademic(e.target.value)}
          >
            {ACADEMIC_OPTIONS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cf-course" className="mb-1 block text-xs font-bold text-ink">
            Target Course / Program
          </label>
          <select
            id="cf-course"
            name="course"
            className={inputCls}
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            {COURSE_OPTIONS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-question" className="mb-1 block text-xs font-bold text-ink">
          Your Question (Optional)
        </label>
        <textarea
          id="cf-question"
          name="question"
          rows={3}
          maxLength={500}
          className={inputCls}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn-shimmer w-full rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
      >
        Continue on WhatsApp →
      </button>
      <p className="text-center text-[11px] text-slate-400">
        Nothing you type here is collected or stored by this website.
      </p>
    </form>
  );
}
