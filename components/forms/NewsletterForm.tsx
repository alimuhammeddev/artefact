"use client";

import { useActionState, useId, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Info, LoaderCircle } from "lucide-react";
import { subscribeToNewsletter } from "@/app/actions";
import { EMAIL_RE, initialFormState } from "@/lib/forms";
import { cn } from "@/lib/utils";

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialFormState);
  const [clientError, setClientError] = useState<string | null>(null);
  const id = useId();
  const error = clientError ?? (state.status === "error" ? state.message : null);
  const notice = !clientError && (state.status === "success" || state.status === "unconfigured") ? state : null;

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={(e) => {
        const value = String(new FormData(e.currentTarget).get("email") ?? "").trim();
        const problem = !value
          ? "Please enter your email address."
          : !EMAIL_RE.test(value)
            ? "That doesn't look like a valid email address."
            : null;
        setClientError(problem);
        if (problem) e.preventDefault();
      }}
      className="w-full"
    >
      <label htmlFor={`${id}-email`} className="eyebrow text-ivory/60">
        Email address
      </label>
      <div
        className={cn(
          "mt-3 flex flex-col gap-3 border-b pb-3 transition-colors sm:flex-row sm:items-center",
          error ? "border-[#e7b4a2]" : "border-ivory/40 focus-within:border-ivory",
        )}
      >
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-status`}
          onChange={() => clientError && setClientError(null)}
          className="min-w-0 flex-1 bg-transparent py-2 font-serif text-2xl text-ivory placeholder:text-ivory/35 focus:outline-none md:text-3xl"
        />
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-3 bg-ivory px-7 eyebrow text-charcoal transition-colors hover:bg-white disabled:opacity-70"
        >
          {pending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden /> Subscribing
            </>
          ) : (
            <>
              Subscribe
              <ArrowRight
                className="size-3.5 transition-transform duration-500 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden
              />
            </>
          )}
        </button>
      </div>

      <div id={`${id}-status`} aria-live="polite" className="min-h-14 pt-4 text-sm">
        {/* Keyed by message so each new status fades in; no exit gating, so a
            fresh result is never held back behind an outgoing one. */}
        {error ? (
          <motion.p
            key={`error:${error}`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#f1c5b5]"
          >
            {error}
          </motion.p>
        ) : notice ? (
          <motion.p
            key={`${notice.status}:${notice.message}`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex max-w-xl items-start gap-3 text-ivory/85"
          >
            {notice.status === "success" ? (
              <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
            ) : (
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            )}
            {notice.message}
          </motion.p>
        ) : null}
      </div>
      <p className="text-xs leading-relaxed text-ivory/45">
        We will only use your email to send Artefact news. Unsubscribe at any time.
      </p>
    </form>
  );
}
