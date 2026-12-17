"use client";

import { FormEvent, useState } from "react";
import {
  formatCommissionMessage,
  whatsappUrl,
  type CommissionFormData,
} from "@/lib/whatsapp";

const CATEGORIES = [
  "Custom Paintings",
  "Portrait Commissions",
  "Religious Artwork",
  "Wall Art and Murals",
  "Resin Art",
  "Institutional and Large-Scale Artwork",
  "Designer Rangoli",
  "Personalized Gifts",
  "Other",
];

const fieldClass =
  "w-full rounded-xl border border-navy/15 bg-white/70 px-4 py-3 text-sm text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-royal";

export function CommissionForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(data: CommissionFormData) {
    const next: Record<string, string> = {};
    if (!data.fullName.trim()) next.fullName = "Please enter your name.";
    if (!data.whatsapp.trim())
      next.whatsapp = "Please enter a WhatsApp number.";
    if (!data.category) next.category = "Please select a category.";
    if (!data.description.trim())
      next.description = "Please describe your idea.";
    return next;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: CommissionFormData = {
      fullName: String(fd.get("fullName") || ""),
      whatsapp: String(fd.get("whatsapp") || ""),
      email: String(fd.get("email") || "") || undefined,
      category: String(fd.get("category") || ""),
      description: String(fd.get("description") || ""),
      dimensions: String(fd.get("dimensions") || "") || undefined,
      budget: String(fd.get("budget") || "") || undefined,
      completionDate: String(fd.get("completionDate") || "") || undefined,
    };

    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = formatCommissionMessage(data);
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" name="fullName" required error={errors.fullName}>
          <input
            name="fullName"
            className={fieldClass}
            placeholder="Your name"
            autoComplete="name"
          />
        </Field>
        <Field
          label="WhatsApp Number"
          name="whatsapp"
          required
          error={errors.whatsapp}
        >
          <input
            name="whatsapp"
            className={fieldClass}
            placeholder="+91 …"
            autoComplete="tel"
            inputMode="tel"
          />
        </Field>
      </div>

      <Field label="Email (optional)" name="email">
        <input
          name="email"
          type="email"
          className={fieldClass}
          placeholder="you@example.com"
          autoComplete="email"
        />
      </Field>

      <Field
        label="Project Category"
        name="category"
        required
        error={errors.category}
      >
        <select name="category" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select a category
          </option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Description of the idea"
        name="description"
        required
        error={errors.description}
      >
        <textarea
          name="description"
          rows={5}
          className={fieldClass}
          placeholder="Tell us what you envision — theme, references, mood, occasion…"
        />
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Preferred dimensions / size" name="dimensions">
          <input
            name="dimensions"
            className={fieldClass}
            placeholder="e.g. 24 × 36 inches, or wall size"
          />
        </Field>
        <Field label="Budget range (optional)" name="budget">
          <input
            name="budget"
            className={fieldClass}
            placeholder="Optional"
          />
        </Field>
      </div>

      <Field label="Required completion date" name="completionDate">
        <input name="completionDate" type="date" className={fieldClass} />
      </Field>

      <p className="text-sm leading-relaxed text-charcoal/60">
        Submitting opens WhatsApp with your project details. Attach reference
        images directly in the chat — no account required.
      </p>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-full bg-magenta px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-navy md:w-auto"
      >
        Continue on WhatsApp
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-navy">
        {label}
        {required ? <span className="text-magenta"> *</span> : null}
      </span>
      {children}
      {error ? (
        <span className="mt-1.5 block text-xs text-magenta" role="alert">
          {error}
        </span>
      ) : null}
      <span className="sr-only" id={`${name}-hint`} />
    </label>
  );
}
