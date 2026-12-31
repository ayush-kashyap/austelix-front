"use client";

import { useState } from "react";
import { Check, ChevronDown, Send } from "lucide-react";
import { buttonClass } from "@/components/button-link";
import { cn } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUBJECTS = [
  "General inquiry",
  "A new project",
  "Partnership",
  "Support",
  "Something else",
];

const initialState = {
  name: "",
  email: "",
  company: "",
  subject: SUBJECTS[0],
  message: "",
  website: "", // hidden from people; see the field below
};

const CONTROL =
  "block w-full rounded-[10px] border bg-canvas px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink-2 focus:border-ink focus:ring-1 focus:ring-ink";

function controlProps(id, error) {
  return {
    id,
    name: id,
    className: cn(CONTROL, error ? "border-brand" : "border-line"),
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">
        {label} {hint && <span className="font-normal text-ink-2">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-brand-text">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success

  const update = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(values.email)) next.email = "Enter a valid email.";
    if (!values.message.trim()) next.message = "Tell us a little about it.";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          company: values.company,
          subject: values.subject,
          description: values.message,
          website: values.website,
        }),
      });

      const resData = await response.json();

      if (response.ok && resData.status) {
        setStatus("success");
        setValues(initialState);
      } else {
        setStatus("idle");
        setErrors((prev) => ({
          ...prev,
          submit: resData.detail || "Failed to send message. Please try again.",
        }));
      }
    } catch (err) {
      console.error(err);
      setStatus("idle");
      setErrors((prev) => ({
        ...prev,
        submit: "An unexpected error occurred. Please try again.",
      }));
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-[14px] bg-brand text-white">
          <Check size={28} aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight">Message sent</h2>
        <p className="max-w-xs leading-relaxed text-ink-2">
          Thanks for reaching out. We&apos;ll get back to you within one to two business
          days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={buttonClass({ variant: "secondary", size: "md", className: "mt-2" })}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="text-[1.75rem] font-extrabold tracking-tight">Send us a message</h2>
      <p className="mt-1 text-ink-2">
        We&apos;ll get back to you within one to two business days.
      </p>

      {/* Trap for bots: people never see or reach this field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={update("website")}
        />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input
            {...controlProps("name", errors.name)}
            value={values.name}
            onChange={update("name")}
            autoComplete="name"
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            {...controlProps("email", errors.email)}
            type="email"
            value={values.email}
            onChange={update("email")}
            autoComplete="email"
            placeholder="you@company.com"
          />
        </Field>
        <Field id="company" label="Company" hint="(optional)">
          <input
            {...controlProps("company")}
            value={values.company}
            onChange={update("company")}
            autoComplete="organization"
          />
        </Field>
        <Field id="subject" label="I'm reaching out about">
          <div className="relative">
            <select
              {...controlProps("subject")}
              className={cn(CONTROL, "cursor-pointer appearance-none border-line pr-11")}
              value={values.subject}
              onChange={update("subject")}
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s} className="bg-surface text-ink">
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-2"
            />
          </div>
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Message" error={errors.message}>
            <textarea
              {...controlProps("message", errors.message)}
              className={cn(
                CONTROL,
                "min-h-36 resize-y",
                errors.message ? "border-brand" : "border-line"
              )}
              value={values.message}
              onChange={update("message")}
              placeholder="Tell us a little about what you have in mind"
              rows={5}
            />
          </Field>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={buttonClass({ className: "mt-7 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto" })}
      >
        {status === "submitting" ? "Sending..." : "Send message"}
        <Send size={17} aria-hidden="true" />
      </button>
      {errors.submit && (
        <p role="alert" className="mt-4 text-sm font-semibold text-brand-text">
          {errors.submit}
        </p>
      )}
    </form>
  );
}

export default ContactForm;
