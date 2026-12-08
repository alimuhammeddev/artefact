"use client";

import { useActionState, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Info, LoaderCircle } from "lucide-react";
import { sendEnquiry } from "@/app/actions";
import { EMAIL_RE, ENQUIRY_TOPICS, initialFormState } from "@/lib/forms";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "topic" | "date" | "message" | "consent", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const topic = String(data.get("topic") ?? "");
  const message = String(data.get("message") ?? "").trim();
  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!(ENQUIRY_TOPICS as readonly string[]).includes(topic)) errors.topic = "Please choose a topic.";
  if (message.length < 20) errors.message = "Please give us a little more detail (at least 20 characters).";
  if (message.length > 2000) errors.message = "Please keep your message under 2,000 characters.";
  if (data.get("consent") !== "on") errors.consent = "Please confirm we may use your details to reply.";
  return errors;
}

const fieldClass = (invalid?: boolean) =>
  cn(
    "mt-2 w-full border bg-ivory px-4 py-3.5 text-[0.9375rem] transition-colors focus:outline-none",
    invalid ? "border-[#a4532f]" : "border-charcoal/20 hover:border-charcoal/45 focus:border-charcoal",
  );

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden pt-2 text-sm text-[#a4532f]"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function EnquiryForm() {
  const id = useId();
  const [state, formAction, pending] = useActionState(sendEnquiry, initialFormState);
  const [clientErrors, setClientErrors] = useState<Errors | null>(null);
  const [length, setLength] = useState(0);

  // Client errors take priority; otherwise show anything the server reported.
  const errors: Errors = clientErrors ?? (state.fieldErrors as Errors | undefined) ?? {};
  const f = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const clearError = (name: keyof Errors) =>
    setClientErrors((e) => (e && e[name] ? { ...e, [name]: undefined } : e));

  const done = state.status === "success" || state.status === "unconfigured";

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={(e) => {
        const found = validate(new FormData(e.currentTarget));
        const hasErrors = Object.keys(found).length > 0;
        setClientErrors(hasErrors ? found : null);
        if (hasErrors) {
          e.preventDefault();
          const first = Object.keys(found)[0];
          (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
        }
      }}
      className="grid gap-6 sm:grid-cols-2"
    >
      <div>
        <label htmlFor={`${id}-name`} className="eyebrow text-charcoal/60">
          Full name
        </label>
        <input {...f("name")} type="text" autoComplete="name" className={fieldClass(Boolean(errors.name))} onChange={() => clearError("name")} />
        <FieldError id={`${id}-name-error`} message={errors.name} />
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="eyebrow text-charcoal/60">
          Email
        </label>
        <input
          {...f("email")}
          type="email"
          inputMode="email"
          autoComplete="email"
          className={fieldClass(Boolean(errors.email))}
          onChange={() => clearError("email")}
        />
        <FieldError id={`${id}-email-error`} message={errors.email} />
      </div>

      <div>
        <label htmlFor={`${id}-topic`} className="eyebrow text-charcoal/60">
          Topic
        </label>
        <select {...f("topic")} defaultValue="" className={fieldClass(Boolean(errors.topic))} onChange={() => clearError("topic")}>
          <option value="" disabled>
            Choose a topic
          </option>
          {ENQUIRY_TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <FieldError id={`${id}-topic-error`} message={errors.topic} />
      </div>

      <div>
        <label htmlFor={`${id}-date`} className="eyebrow text-charcoal/60">
          Planned visit date <span className="normal-case tracking-normal text-charcoal/40">(optional)</span>
        </label>
        <input {...f("date")} type="date" className={fieldClass(Boolean(errors.date))} />
        <FieldError id={`${id}-date-error`} message={errors.date} />
      </div>

      <div className="sm:col-span-2">
        <div className="flex items-baseline justify-between">
          <label htmlFor={`${id}-message`} className="eyebrow text-charcoal/60">
            Your message
          </label>
          <span className={cn("text-xs tabular-nums", length > 2000 ? "text-[#a4532f]" : "text-charcoal/40")}>
            {length} / 2000
          </span>
        </div>
        <textarea
          {...f("message")}
          rows={6}
          className={cn(fieldClass(Boolean(errors.message)), "resize-y")}
          onChange={(e) => {
            setLength(e.target.value.length);
            clearError("message");
          }}
        />
        <FieldError id={`${id}-message-error`} message={errors.message} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-charcoal/75">
          <input
            {...f("consent")}
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-charcoal"
            onChange={() => clearError("consent")}
          />
          I agree that Artefact may use these details to respond to my enquiry.
        </label>
        <FieldError id={`${id}-consent-error`} message={errors.consent} />
      </div>

      <div className="flex flex-col gap-6 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center gap-3 bg-charcoal px-8 eyebrow text-ivory transition-colors hover:bg-umber disabled:opacity-70"
        >
          {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
          {pending ? "Sending" : "Send enquiry"}
        </button>
        <div aria-live="polite" className="text-sm">
          {!clientErrors && state.status !== "idle" && (
            <motion.p
              key={state.message}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-2.5",
                state.status === "error" ? "text-[#a4532f]" : "text-charcoal/80",
              )}
            >
              {state.status === "error" && <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />}
              {state.status === "success" && <Check className="mt-0.5 size-4 shrink-0" aria-hidden />}
              {state.status === "unconfigured" && <Info className="mt-0.5 size-4 shrink-0" aria-hidden />}
              {state.message}
            </motion.p>
          )}
          {clientErrors && <p className="text-[#a4532f]">Please check the highlighted fields.</p>}
        </div>
      </div>
      {done && <span className="sr-only">Form submitted.</span>}
    </form>
  );
}
