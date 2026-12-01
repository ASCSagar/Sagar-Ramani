"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Controller, useForm } from "react-hook-form";

import { MagneticButton } from "@/components/animations/magnetic-button";
import { useAnimationSettings } from "@/components/providers/animation-provider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MOTION_EASES } from "@/config/motion";
import {
  contactSchema,
  enquiryPurposes,
  type ContactFormValues,
} from "@/lib/validations/contact";

interface SubmitStatus {
  type: "success" | "error";
  message: string;
}

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus | null>(null);
  const [lastSubmittedKey, setLastSubmittedKey] = useState<string | null>(null);
  const { shouldReduceMotion } = useAnimationSettings();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      purpose: enquiryPurposes[0],
      message: "",
      website: "",
      turnstileToken: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    const submissionKey = `${values.email}:${values.purpose}:${values.message.trim()}`;
    if (lastSubmittedKey === submissionKey) {
      setStatus({
        type: "error",
        message: "You have already submitted this message. To send an update, please modify your text.",
      });
      return;
    }

    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok) {
        setStatus({
          type: "error",
          message:
            data.error ||
            "Unable to deliver your message right now. Please wait a moment to retry, or reach out directly via LinkedIn.",
        });
        return;
      }

      setLastSubmittedKey(submissionKey);
      setStatus({
        type: "success",
        message: data.message || "Thank you for getting in touch. Your message has been received.",
      });
      reset();
    } catch {
      setStatus({
        type: "error",
        message: "Network connection error while sending your message. Please check your connection and try again.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form" className="space-y-6">
      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-wider text-white/70">
            Name
          </Label>
          <Input
            id="contact-name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="h-11 rounded-xl border-white/15 bg-black/40 text-sm text-white placeholder:text-white/35 transition-colors focus-visible:border-[#D0FF35]"
            {...register("name")}
          />
          {errors.name ? (
            <p id="contact-name-error" role="alert" className="font-mono text-xs text-red-400">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-wider text-white/70">
            Email
          </Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="h-11 rounded-xl border-white/15 bg-black/40 text-sm text-white placeholder:text-white/35 transition-colors focus-visible:border-[#D0FF35]"
            {...register("email")}
          />
          {errors.email ? (
            <p id="contact-email-error" role="alert" className="font-mono text-xs text-red-400">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-company" className="font-mono text-xs uppercase tracking-wider text-white/70">
            Company (Optional)
          </Label>
          <Input
            id="contact-company"
            placeholder="Organization or team"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "contact-company-error" : undefined}
            className="h-11 rounded-xl border-white/15 bg-black/40 text-sm text-white placeholder:text-white/35 transition-colors focus-visible:border-[#D0FF35]"
            {...register("company")}
          />
          {errors.company ? (
            <p id="contact-company-error" role="alert" className="font-mono text-xs text-red-400">
              {errors.company.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-purpose" className="font-mono text-xs uppercase tracking-wider text-white/70">
            Enquiry Purpose
          </Label>
          <Controller
            name="purpose"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => {
                  if (value) field.onChange(value);
                }}
              >
                <SelectTrigger
                  id="contact-purpose"
                  className="h-11 w-full rounded-xl border-white/15 bg-black/40 text-sm text-white transition-colors"
                  aria-invalid={Boolean(errors.purpose)}
                  aria-describedby={errors.purpose ? "contact-purpose-error" : undefined}
                >
                  <SelectValue placeholder="Select a purpose" />
                </SelectTrigger>
                <SelectContent className="border-white/15 bg-[#121212] text-white">
                  {enquiryPurposes.map((purpose) => (
                    <SelectItem key={purpose} value={purpose}>
                      {purpose}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.purpose ? (
            <p id="contact-purpose-error" role="alert" className="font-mono text-xs text-red-400">
              {errors.purpose.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-wider text-white/70">
          Message
        </Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder="Share a brief overview of your project, role, or engineering goals."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="rounded-xl border-white/15 bg-black/40 text-sm text-white placeholder:text-white/35 transition-colors focus-visible:border-[#D0FF35]"
          {...register("message")}
        />
        {errors.message ? (
          <p id="contact-message-error" role="alert" className="font-mono text-xs text-red-400">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait">
          {status ? (
            <motion.div
              key={`${status.type}-${status.message}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: MOTION_EASES.framer.out }}
              role={status.type === "error" ? "alert" : "status"}
              className={
                status.type === "success"
                  ? "flex items-start gap-2.5 rounded-xl border border-[#D0FF35]/40 bg-[#D0FF35]/10 p-4 font-body text-sm text-white"
                  : "flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-4 font-body text-sm text-red-300"
              }
            >
              {status.type === "success" ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#D0FF35]" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              )}
              <span>{status.message}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <MagneticButton className="w-full sm:w-auto">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#D0FF35] px-8 py-4 font-mono text-xs sm:text-sm font-bold text-[#0C0C0C] uppercase tracking-wider transition-all hover:bg-white active:scale-95 disabled:opacity-50 cursor-pointer shadow-[0_0_25px_rgba(208,255,55,0.2)]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </MagneticButton>
    </form>
  );
}
