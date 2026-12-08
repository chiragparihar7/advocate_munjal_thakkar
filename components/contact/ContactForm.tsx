"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleCheck, Info, Send } from "lucide-react";
import { practiceAreas } from "@/data/practice-areas";
import { isPlaceholder, site } from "@/data/site";
import { cn } from "@/lib/cn";

type FieldName = "name" | "email" | "phone" | "subject" | "message" | "consent";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<FieldName, string>>;

type FormStatus = "idle" | "opened-email" | "not-configured";

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consent: false,
};

const FIELD_ORDER: FieldName[] = ["name", "email", "phone", "subject", "message", "consent"];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.phone.trim() && !/^[+\d][\d\s-]{6,}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  }
  if (!values.subject) errors.subject = "Please select the nature of your enquiry.";
  if (values.message.trim().length < 20) {
    errors.message = "Please provide a brief outline (at least 20 characters).";
  }
  if (!values.consent) errors.consent = "Please confirm that you have read the note above.";
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[13px] text-[#9F2D20]">
      {message}
    </p>
  );
}

const inputClass =
  "mt-2 block w-full rounded-[2px] border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy";

/**
 * Frontend-only enquiry form. There is no backend: when a verified office
 * email is configured, a valid submission opens the visitor's email
 * application with the message prefilled. Until then, the visitor is asked
 * to contact the office directly. Nothing is sent or stored by this site.
 */
export default function ContactForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const officeEmail = site.contact.email;
  const emailConfigured = !isPlaceholder(officeEmail);

  const fieldId = (name: FieldName) => `${id}-${name}`;
  const errorId = (name: FieldName) => `${id}-${name}-error`;

  const update = <K extends keyof FormValues>(name: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      setStatus("idle");
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(firstInvalid))}`)?.focus();
      return;
    }

    if (!emailConfigured) {
      setStatus("not-configured");
      return;
    }

    const subject = `Enquiry: ${values.subject} — ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
      `Nature of enquiry: ${values.subject}`,
      "",
      values.message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    window.location.href = `mailto:${officeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened-email");
  };

  const describedBy = (name: FieldName, hint?: string) =>
    [hint, errors[name] ? errorId(name) : null].filter(Boolean).join(" ") || undefined;


  const labelClass = "text-[13px] font-semibold uppercase tracking-[0.1em] text-navy";
  const borderFor = (name: FieldName) => (errors[name] ? "border-[#9F2D20]" : "border-line");

  return (
    <div className="border border-line bg-white p-7 md:p-10">
      <h2 id="enquiry-form" className="font-heading text-[1.9rem] text-navy">
        Send an enquiry
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="mt-6 flex gap-3 border-l-2 border-gold bg-ivory px-5 py-4 text-[14px] leading-relaxed text-ink/80">
        <Info size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-deep" />
        <p>
          Please share only a brief, general outline of your matter. Do not include confidential or
          sensitive details. Sending an enquiry does not create an advocate–client relationship.
        </p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate aria-labelledby="enquiry-form" className="mt-8 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={fieldId("name")} className={labelClass}>
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id={fieldId("name")}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("name")}
              className={cn(inputClass, borderFor("name"))}
            />
            <FieldError id={errorId("name")} message={errors.name} />
          </div>
          <div>
            <label htmlFor={fieldId("email")} className={labelClass}>
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id={fieldId("email")}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("email")}
              className={cn(inputClass, borderFor("email"))}
            />
            <FieldError id={errorId("email")} message={errors.email} />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={fieldId("phone")} className={labelClass}>
              Phone <span className="font-normal normal-case tracking-normal text-muted">(optional)</span>
            </label>
            <input
              id={fieldId("phone")}
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => update("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy("phone")}
              className={cn(inputClass, borderFor("phone"))}
            />
            <FieldError id={errorId("phone")} message={errors.phone} />
          </div>
          <div>
            <label htmlFor={fieldId("subject")} className={labelClass}>
              Nature of Enquiry <span aria-hidden="true">*</span>
            </label>
            <select
              id={fieldId("subject")}
              name="subject"
              required
              value={values.subject}
              onChange={(event) => update("subject", event.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={describedBy("subject")}
              className={cn(inputClass, borderFor("subject"), "appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10")}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath fill='none' stroke='%23142B43' stroke-width='1.5' d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E\")",
              }}
            >
              <option value="" disabled>
                Select an option
              </option>
              {practiceAreas.map((area) => (
                <option key={area.slug} value={area.title}>
                  {area.title}
                </option>
              ))}
              <option value="General Enquiry">General Enquiry</option>
            </select>
            <FieldError id={errorId("subject")} message={errors.subject} />
          </div>
        </div>

        <div>
          <label htmlFor={fieldId("message")} className={labelClass}>
            Brief Outline <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={fieldId("message")}
            name="message"
            rows={6}
            required
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message", `${id}-message-hint`)}
            className={cn(inputClass, borderFor("message"), "resize-y")}
          />
          <p id={`${id}-message-hint`} className="mt-2 text-[13px] text-muted">
            A short, general description is sufficient at this stage.
          </p>
          <FieldError id={errorId("message")} message={errors.message} />
        </div>

        <div>
          <div className="flex gap-3">
            <input
              id={fieldId("consent")}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => update("consent", event.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describedBy("consent")}
              className="mt-1 h-4 w-4 shrink-0 rounded-none border-line accent-navy"
            />
            <label htmlFor={fieldId("consent")} className="text-[14px] leading-relaxed text-ink/80">
              I understand that this enquiry does not create an advocate–client relationship and that I
              am contacting the office on my own initiative. <span aria-hidden="true">*</span>
            </label>
          </div>
          <FieldError id={errorId("consent")} message={errors.consent} />
        </div>

        <button
          type="submit"
          className="group inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[2px] bg-navy px-8 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-navy-light sm:w-auto"
        >
          {emailConfigured ? "Compose Email" : "Submit Enquiry"}
          <Send size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </button>

        <div aria-live="polite" role="status">
          {status === "opened-email" ? (
            <p className="flex gap-3 border border-line bg-ivory px-5 py-4 text-[14px] leading-relaxed text-ink">
              <CircleCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-deep" />
              Your email application should now open with your message. Please review it and press send.
              If nothing opens, write to {officeEmail} directly.
            </p>
          ) : null}
          {status === "not-configured" ? (
            <p className="flex gap-3 border border-gold/50 bg-gold/[0.06] px-5 py-4 text-[14px] leading-relaxed text-ink">
              <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-deep" />
              Online enquiries are not yet available. Your message has not been sent. Please contact the
              office directly by telephone or email using the details on this page.
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
