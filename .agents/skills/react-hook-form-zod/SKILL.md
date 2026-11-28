---
name: react-hook-form-zod
description: Build performant, accessible lead capture forms and complex multi-step forms using React Hook Form and Zod schema validation in React/Next.js, including typed validation, asynchronous submission, error states, and UI feedback.
---

# React Hook Form + Zod Skill

This skill covers building type-safe, performant, and accessible forms in React and Next.js by combining React Hook Form's uncontrolled form state with Zod's robust runtime schema validation.

## When to Use

- Building lead capture forms, contact pages, quote calculators, and user registration flows.
- Validating complex inputs (emails, international phone numbers, file uploads, conditional fields).
- Implementing multi-step wizards with per-step validation gates.
- Pairing with shadcn/ui `<Form>` primitives for complete accessibility (ARIA describedby, error focus).

## Installation & Setup

```bash
npm install react-hook-form @hookform/resolvers zod
```

## Complete Production Recipe: Lead Generation Form

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { Loader2 } from "lucide-react";

// 1. Define Zod Validation Schema
export const leadFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(50),
  email: z.string().email("Please enter a valid work email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits").regex(/^[0-9+() -]+$/, "Invalid phone format"),
  companySize: z.enum(["1-10", "11-50", "51-200", "201+"], {
    errorMap: () => ({ message: "Please select your company size" }),
  }),
  budget: z.string().min(1, "Please specify your budget range"),
  message: z.string().min(10, "Please share more details (at least 10 characters)").max(1000),
  honeypot: z.string().max(0, "Spam detected"), // Anti-bot trap
});

export type LeadFormData = z.infer<typeof leadFormSchema>;

export function LeadCaptureForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companySize: "1-10",
      budget: "$5k - $10k",
      message: "",
      honeypot: "",
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    // Check spam honeypot
    if (data.honeypot) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Submission failed");
      setSubmitted(true);
      form.reset();
    } catch (err) {
      form.setError("root", { message: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 text-center bg-card rounded-2xl border shadow-sm">
        <h3 className="text-2xl font-bold text-foreground">Thank you!</h3>
        <p className="text-muted-foreground mt-2">We've received your inquiry and will respond within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-xl mx-auto p-6 bg-card border rounded-2xl shadow-sm">
      {/* Honeypot hidden input */}
      <input type="text" {...form.register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" />

      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          {...form.register("fullName")}
          placeholder="Jane Doe"
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {form.formState.errors.fullName && (
          <p className="text-destructive text-xs mt-1">{form.formState.errors.fullName.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">Work Email</label>
        <input
          type="email"
          {...form.register("email")}
          placeholder="jane@company.com"
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {form.formState.errors.email && (
          <p className="text-destructive text-xs mt-1">{form.formState.errors.email.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-semibold shadow hover:opacity-95 transition-opacity disabled:opacity-50"
      >
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        {isSubmitting ? "Submitting..." : "Request Proposal"}
      </button>
    </form>
  );
}
```

## Form Best Practices

1. **Uncontrolled by Default**: React Hook Form does not trigger re-renders on every keystroke, keeping large forms fast.
2. **Inline Error Clear**: Clear errors as soon as valid input is entered (`mode: "onTouched"` or `"onChange"`).
3. **Accessibility**: Always link labels to inputs with `htmlFor` / `id` and connect error messages using `aria-invalid` and `aria-describedby`.
4. **Honeypot Spam Defense**: Always include a hidden honeypot field (`display: none`, empty required) to filter out automated bots.
