"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

/*
 * Enquiry form → opens WhatsApp with the details pre-typed.
 * PRIVACY: no data is stored on any server. Nothing is sent anywhere until the
 * visitor presses "Send" inside WhatsApp themselves.
 */

type CourseOption = { value: string; label: string };
type Errors = Partial<Record<"name" | "phone", string>>;

const PHONE_RE = /^(?:\+91|0)?[6-9]\d{9}$/;
const BATCHES = ["Morning", "Evening", "Weekend"] as const;

function readCourseFromUrl(valid: Set<string>): string | null {
  try {
    const v = new URLSearchParams(window.location.search).get("course");
    return v && valid.has(v) ? v : null;
  } catch {
    return null;
  }
}

export function ContactForm({ courses, whatsapp }: { courses: CourseOption[]; whatsapp: string }) {
  const options: CourseOption[] = [{ value: "demo", label: "Free Demo Class" }, ...courses, { value: "other", label: "Other" }];
  const [course, setCourse] = useState("demo");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  // Prefill the course from /contact?course=<slug> (Enquire / Free Demo links).
  useEffect(() => {
    const valid = new Set(options.map((o) => o.value));
    const raf = window.requestAnimationFrame(() => {
      const initial = readCourseFromUrl(valid);
      if (initial) setCourse(initial);
    });
    return () => window.cancelAnimationFrame(raf);
    // options are derived from props that never change after build
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/[\s-]/g, "");
    const batch = String(data.get("batch") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Kripya apna naam likhein (kam se kam 2 akshar).";
    if (!PHONE_RE.test(phone)) next.phone = "Kripya sahi 10-digit mobile number likhein.";
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.phone) return phoneRef.current?.focus();

    setBusy(true);
    const courseLabel = options.find((o) => o.value === course)?.label ?? course;
    const text = [
      "Namaste! Mujhe admission/enquiry ke liye jaankari chahiye.",
      `Naam: ${name}`,
      `Phone: ${phone}`,
      `Course: ${courseLabel}`,
      `Batch: ${batch}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;

    try {
      // Don't pass "noopener" here: it makes window.open() always return null,
      // which would look like a blocked popup. Cut the opener link manually instead.
      const win = window.open(url, "_blank");
      if (win) win.opener = null;
      else window.location.href = url; // popup blocked → same tab
    } catch {
      window.location.href = url;
    }
    setSuccess(true);
    form.reset();
    setCourse("demo");
    setBusy(false);
  };

  const field =
    "mt-1.5 block min-h-12 w-full rounded-xl border-2 border-dark/25 bg-white px-4 py-3 text-base text-dark placeholder:text-[#6b6b75] focus:border-dark aria-[invalid=true]:border-cta-to";
  const label = "font-heading text-sm font-semibold text-dark";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5" aria-describedby="form-privacy">
      <div>
        <label htmlFor="cf-name" className={label}>Naam <span aria-hidden="true">*</span></label>
        <input
          ref={nameRef}
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "cf-name-err" : undefined}
          className={field}
          placeholder="Aapka naam"
        />
        {errors.name ? <p id="cf-name-err" className="mt-1.5 text-sm font-medium text-cta-to">{errors.name}</p> : null}
      </div>

      <div>
        <label htmlFor="cf-phone" className={label}>Mobile Number <span aria-hidden="true">*</span></label>
        <input
          ref={phoneRef}
          id="cf-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "cf-phone-err" : undefined}
          className={field}
          placeholder="98XXXXXXXX"
        />
        {errors.phone ? <p id="cf-phone-err" className="mt-1.5 text-sm font-medium text-cta-to">{errors.phone}</p> : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-course" className={label}>Course</label>
          <select id="cf-course" name="course" value={course} onChange={(e) => setCourse(e.target.value)} className={field}>
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cf-batch" className={label}>Batch</label>
          <select id="cf-batch" name="batch" defaultValue="Morning" className={field}>
            {BATCHES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={label}>Message <span className="font-normal text-ink-muted">(optional)</span></label>
        <textarea id="cf-message" name="message" rows={3} className={field} placeholder="Koi sawal ho toh likhein…" />
      </div>

      <button type="submit" disabled={busy} className="btn btn-cta w-full text-base disabled:opacity-70">
        {busy ? "Bhej rahe hain…" : "WhatsApp par Enquiry Bhejein"}
      </button>

      <p role="status" aria-live="polite" className="min-h-6 text-center font-medium text-[#166534]">
        {success ? "Shukriya! WhatsApp khul gaya hai — wahan Send dabayein. Hum jaldi reply karenge." : ""}
      </p>
      <p id="form-privacy" className="-mt-3 text-center text-sm text-ink-muted">
        Aapki details hamare server par save nahi hoti — sirf WhatsApp message banta hai.
      </p>
    </form>
  );
}
