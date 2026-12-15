"use client";

import { useActionState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { Button, ButtonIcon } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";

const initial: ContactState | null = null;

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initial);

  if (state?.ok) {
    return (
      <div role="status" className="rounded-2xl bg-bg p-8 text-center ring-1 ring-border">
        <CheckCircle2 size={32} strokeWidth={1.5} className="mx-auto mb-3 text-accent" aria-hidden="true" />
        <h3 className="mb-1.5 font-serif text-2xl tracking-[-0.015em] text-fg">Message sent</h3>
        <p className="text-[15px] text-fg-muted">I&apos;ll reply within 24 hours.</p>
      </div>
    );
  }

  const errors = state?.ok === false ? state.fieldErrors ?? {} : {};

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" type="text" required error={errors.name?.[0]} />
        <Field label="Email" name="email" type="email" required error={errors.email?.[0]} />
      </div>
      <Field
        label="Mobile number"
        name="phone"
        type="tel"
        placeholder="Include country code, e.g. +63"
        required
        error={errors.phone?.[0]}
      />
      <Field
        label="Message"
        name="message"
        as="textarea"
        rows={5}
        required
        error={errors.message?.[0]}
      />
      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px]"
      />
      {state?.ok === false && state.error && !state.fieldErrors && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-950/40 dark:text-red-300 dark:ring-red-900">
          {state.error}
        </p>
      )}
      <Magnetic className="w-full sm:w-auto">
        <Button type="submit" disabled={pending} className="w-full justify-between pr-1.5 pl-5 sm:w-auto">
          {pending ? "Sending…" : "Send message"}
          <ButtonIcon>
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </ButtonIcon>
        </Button>
      </Magnetic>
    </form>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  rows?: number;
  required?: boolean;
  error?: string;
  placeholder?: string;
  as?: "input" | "textarea";
}

function Field({ label, name, type = "text", rows, required, error, placeholder, as = "input" }: FieldProps) {
  const Input = as === "textarea" ? "textarea" : "input";
  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-medium text-fg">
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </span>
      <Input
        name={name}
        type={as === "input" ? type : undefined}
        rows={as === "textarea" ? rows : undefined}
        required={required}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-xl bg-bg px-4 py-3 text-[15px] text-fg ring-1 placeholder:text-fg-subtle",
          "transition-[box-shadow,background-color] duration-300 ease-out-expo focus:bg-surface focus:outline-none focus:ring-2 focus:ring-ring",
          error ? "ring-red-500" : "ring-border"
        )}
      />
      {error && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </label>
  );
}
