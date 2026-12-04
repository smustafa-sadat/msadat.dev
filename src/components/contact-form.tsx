"use client";

import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { contact, site } from "@/content/site";
import {
  CONTACT_LIMITS,
  HONEYPOT_FIELD,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact";
import { cx } from "@/lib/cx";

type Status = "idle" | "sending" | "sent" | "error";

const copy = contact.form;
const FIELDS: ContactField[] = ["name", "email", "message"];

// false in the server HTML, true once React runs. Before that (or with JavaScript off)
// the browser's own validation applies; after it, our inline messages do.
const noopSubscribe = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

export function ContactForm() {
  const hydrated = useHydrated();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  function showErrors(form: HTMLFormElement, next: ContactErrors) {
    setErrors(next);
    const first = FIELDS.find((field) => next[field]);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const check = validateContact(values);
    setFormError(null);
    if (!check.ok) return showErrors(form, check.errors);

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await response.json().catch(() => ({}))) as ContactResponse;
      if (response.ok && body.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      if (body.errors) showErrors(form, body.errors);
      // 502 = Resend failed: show the generic message, which links the email address.
      setFormError(response.status === 502 ? null : (body.error ?? null));
      setStatus("error");
    } catch {
      setFormError(null);
      setStatus("error");
    }
  }

  // Typing in a field clears its error.
  function onInput(event: FormEvent<HTMLFormElement>) {
    const field = (event.target as HTMLInputElement).name as ContactField;
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        tabIndex={-1}
        ref={(node) => node?.focus()}
        className="animate-rise border-t-2 border-ink pt-6 outline-none"
      >
        <p className="text-[24px] font-[650] tracking-[-0.015em]">{copy.sentTitle}</p>
        <p className="mt-2 max-w-[44ch] text-faint">{copy.sentBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 cursor-pointer text-[15px] text-lapis underline decoration-lapis/35 underline-offset-4 transition-colors hover:decoration-lapis"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      action="/api/contact"
      method="post"
      noValidate={hydrated}
      onSubmit={onSubmit}
      onInput={onInput}
      aria-label="Contact form"
      className="relative grid gap-7 print:hidden"
    >
      <div className="grid gap-7 sm:grid-cols-2 sm:gap-6">
        <Field name="name" label={copy.name} error={errors.name}>
          <input
            type="text"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.name}
            placeholder=" "
            {...fieldProps("name", errors.name)}
          />
        </Field>
        <Field name="email" label={copy.email} error={errors.email}>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={CONTACT_LIMITS.email}
            placeholder=" "
            {...fieldProps("email", errors.email)}
          />
        </Field>
      </div>

      <Field name="message" label={copy.message} error={errors.message}>
        <textarea
          rows={5}
          required
          minLength={CONTACT_LIMITS.messageMin}
          maxLength={CONTACT_LIMITS.messageMax}
          placeholder={copy.messagePlaceholder}
          {...fieldProps("message", errors.message)}
          className={cx(inputClass, "min-h-[140px] resize-y [field-sizing:content] max-h-[420px]")}
        />
      </Field>

      {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-primary grid disabled:cursor-wait disabled:opacity-70"
        >
          <span className={cx("[grid-area:1/1]", sending && "invisible")}>{copy.submit}</span>
          <span aria-hidden className={cx("[grid-area:1/1]", !sending && "invisible")}>
            {copy.sending}
          </span>
        </button>
        {status === "error" && (
          <p role="alert" className="max-w-[44ch] text-[15px] text-danger">
            {formError ?? (
              <>
                {copy.failed}{" "}
                <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                  {site.email}
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
}

// Underline fields with floating labels. The label sits inside the field like a placeholder
// and floats up when the field is focused or filled. Pure CSS (`peer`), so it also works
// before React loads. The message's real placeholder only shows once its label has floated.
const inputClass = cx(
  "peer block w-full rounded-none border-0 border-b border-line bg-transparent px-0 pt-6 pb-2 text-[17px] text-ink",
  "transition-[border-color,box-shadow] duration-200",
  "placeholder:text-transparent focus:placeholder:text-faint/60",
  "focus:border-lapis focus:shadow-[0_1px_0_var(--lapis)] focus:outline-none",
  "aria-[invalid=true]:border-danger aria-[invalid=true]:focus:shadow-[0_1px_0_var(--danger)]",
  // Keep browser autofill from painting a colored box behind the underline.
  "autofill:shadow-[inset_0_0_0_1000px_var(--paper)] autofill:[-webkit-text-fill-color:var(--ink)]",
  "autofill:focus:shadow-[inset_0_0_0_1000px_var(--paper),0_1px_0_var(--lapis)]",
);

const labelClass = cx(
  "pointer-events-none absolute top-0 left-0 origin-top-left text-[17px] text-faint",
  "translate-y-6 transition-[translate,scale,color] duration-200 ease-out-soft",
  "peer-focus:translate-y-0 peer-focus:scale-[0.8] peer-focus:text-lapis",
  "peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:scale-[0.8]",
  "peer-aria-[invalid=true]:text-danger!",
);

function fieldProps(name: ContactField, error: string | undefined) {
  return {
    id: `contact-${name}`,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `contact-${name}-error` : undefined,
    className: inputClass,
  } as const;
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: ContactField;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="relative">
        {children}
        {/* After the field in the DOM so `peer-*` can style it; still tied to it by htmlFor. */}
        <label htmlFor={`contact-${name}`} className={labelClass}>
          {label}
        </label>
      </div>
      {error && (
        <p id={`contact-${name}-error`} className="mt-2 text-[14px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
