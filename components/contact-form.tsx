"use client";

import { useEffect, useState } from "react";
import FormField from "@/components/form-field";

const STORAGE_KEY = "vay-produkti-contact-form";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

const defaultValues: FormValues = {
  name: "",
  email: "",
  message: "",
};

function getInitialValues(): FormValues {
  if (typeof window === "undefined") {
    return defaultValues;
  }

  const savedValues = window.localStorage.getItem(STORAGE_KEY);

  if (!savedValues) {
    return defaultValues;
  }

  try {
    // Restore the draft only if the stored payload is still valid JSON.
    const parsedValues = JSON.parse(savedValues) as Partial<FormValues>;

    return {
      name: parsedValues.name ?? "",
      email: parsedValues.email ?? "",
      message: parsedValues.message ?? "",
    };
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return defaultValues;
  }
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(getInitialValues);

  useEffect(() => {
    // Keep the current draft in sync with localStorage on every change.
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  }, [values]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField
          id="name"
          label="Name"
          placeholder="Write your name"
          value={values.name}
          onChange={handleChange}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          placeholder="Write your email"
          value={values.email}
          onChange={handleChange}
        />
      </div>
      <FormField
        id="message"
        label="Message"
        placeholder="Write your message"
        as="textarea"
        value={values.message}
        onChange={handleChange}
      />

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="rounded-2xl border border-[var(--line)] bg-[rgba(255,248,240,0.8)] px-4 py-3 text-sm leading-6 text-[var(--ink-muted)]">
          Your text is saved automatically in this browser.
        </p>

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent-coral),var(--accent-sun))] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_36px_rgba(239,122,83,0.28)] transition duration-200 hover:-translate-y-0.5"
        >
          Send message
        </button>
      </div>
    </form>
  );
}
