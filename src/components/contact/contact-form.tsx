"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  MailCheck,
  RotateCcw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { useAnimationSettings } from "@/components/providers/animation-provider";
import { MOTION_EASES } from "@/config/motion";
import {
  contactSchema,
  enquiryPurposes,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

interface SubmitStatus {
  type: "success" | "error";
  message: string;
}

interface ContactFormProps {
  recipientName: string;
  recipientDesignation: string;
  recipientLocation: string;
  recipientEmail: string;
  emailDeliveryConfigured: boolean;
}

export function ContactForm({
  recipientName,
  recipientDesignation,
  recipientLocation,
  recipientEmail,
  emailDeliveryConfigured,
}: ContactFormProps) {
  const [status, setStatus] = useState<SubmitStatus | null>(null);
  const [lastSubmittedKey, setLastSubmittedKey] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [deliveredSummary, setDeliveredSummary] = useState<{
    senderName: string;
    senderEmail: string;
    purpose: string;
  } | null>(null);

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

  const watchedName = useWatch({ control, name: "name" }) ?? "";
  const watchedMessage = useWatch({ control, name: "message" }) ?? "";

  const onSubmit = async (values: ContactFormValues) => {
    const submissionKey = `${values.email}:${values.purpose}:${values.message.trim()}`;
    if (lastSubmittedKey === submissionKey) {
      setStatus({
        type: "error",
        message:
          "You have already submitted this message. To send an update, please modify your text.",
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

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus({
          type: "error",
          message:
            data.error ||
            "Unable to deliver your message right now. Please wait a moment to retry, or reach out directly via email or LinkedIn.",
        });
        return;
      }

      // Only trigger letter-folding / envelope seal state upon verified HTTP 200 delivery
      setLastSubmittedKey(submissionKey);
      setDeliveredSummary({
        senderName: values.name,
        senderEmail: values.email,
        purpose: values.purpose,
      });
      setStatus({
        type: "success",
        message:
          data.message ||
          "Thank you for getting in touch. Your letter has been delivered.",
      });
      reset();
    } catch {
      setStatus({
        type: "error",
        message:
          "Network connection error while sending your message. Please check your connection and try again.",
      });
    }
  };

  const handleComposeAnother = () => {
    setDeliveredSummary(null);
    setStatus(null);
  };

  return (
    <div style={{ perspective: "1400px" }}>
      <AnimatePresence mode="wait">
        {deliveredSummary && status?.type === "success" ? (
          /* DELIVERED ENVELOPE SEAL VIEW (Triggered strictly on verified delivery) */
          <motion.div
            key="sealed-envelope"
            initial={
              shouldReduceMotion ? false : { rotateX: -22, scale: 0.94 }
            }
            animate={{ rotateX: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? undefined : { rotateX: 16, scale: 0.96 }
            }
            transition={{ duration: 0.45, ease: MOTION_EASES.framer.out }}
            style={{ transformOrigin: "top center" }}
            className="rounded-3xl border border-[#D0FF35]/55 bg-[#12150D] text-[#FAF8F5] p-7 sm:p-12 shadow-2xl space-y-8"
          >
            {/* Vector Sealed Envelope Graphic */}
            <div className="max-w-md mx-auto">
              <div className="relative rounded-2xl border border-[#D0FF35]/45 bg-[#0C0C0C] p-6 sm:p-8 overflow-hidden shadow-xl">
                {/* Envelope Diagonal Flap Creases */}
                <svg
                  viewBox="0 0 360 120"
                  className="w-full h-24 text-[#D0FF35]/35 mb-4"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M 8 10 L 180 96 L 352 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    initial={shouldReduceMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                  />
                  <line
                    x1="8"
                    y1="112"
                    x2="132"
                    y2="68"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />
                  <line
                    x1="352"
                    y1="112"
                    x2="228"
                    y2="68"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />
                  <motion.circle
                    cx="180"
                    cy="92"
                    r="16"
                    fill="#D0FF35"
                    initial={shouldReduceMotion ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.25, duration: 0.3, ease: "backOut" }}
                  />
                </svg>

                <div className="text-center space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D0FF35] text-[#0C0C0C] font-mono text-[10px] font-bold uppercase tracking-wider">
                    <MailCheck className="size-3.5" aria-hidden="true" />
                    Sealed &amp; Delivered
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white pt-1">
                    Letter Sent to {recipientName}
                  </h2>
                  <p className="font-body text-sm text-white/75 leading-relaxed">
                    {status.message}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px] text-white/65">
                  <div>
                    <span className="block text-white/40 uppercase text-[9px]">
                      From
                    </span>
                    <span className="text-white font-semibold">
                      {deliveredSummary.senderName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-white/40 uppercase text-[9px]">
                      Subject Track
                    </span>
                    <span className="text-[#D0FF35] font-semibold">
                      {deliveredSummary.purpose}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleComposeAnother}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:border-[#D0FF35] hover:text-[#D0FF35] transition-colors cursor-pointer"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Compose Another Letter</span>
              </button>
            </div>
          </motion.div>
        ) : (
          /* OPEN CONVERSATIONAL ARCHIVAL LETTER SHEET */
          <motion.div
            key="open-letter"
            initial={shouldReduceMotion ? false : { rotateX: 8, scaleY: 0.98 }}
            animate={{ rotateX: 0, scaleY: 1 }}
            exit={
              shouldReduceMotion ? undefined : { rotateX: -18, scaleY: 0.94 }
            }
            transition={{ duration: 0.36, ease: MOTION_EASES.framer.out }}
            style={{ transformOrigin: "top center" }}
            className="rounded-3xl bg-[#F4F4F0] text-[#0C0C0C] border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Letterhead Top Wax/Postmark Strip */}
            <div className="border-b border-black/12 bg-[#EAE9E1] px-6 sm:px-10 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#58554E] font-semibold">
                  To Addressee
                </span>
                <p className="font-heading text-base sm:text-lg font-bold text-[#0C0C0C]">
                  {recipientName}{" "}
                  <span className="font-body text-xs sm:text-sm font-normal text-[#4E4C46]">
                    — {recipientDesignation}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right font-mono text-[10px] text-[#58554E] hidden sm:block">
                  <span className="block uppercase tracking-wider">Origin</span>
                  <span className="font-semibold text-[#0C0C0C]">
                    {recipientLocation}
                  </span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-[#0C0C0C] text-[#D0FF35] font-mono text-[10px] uppercase tracking-[0.16em] font-bold">
                  SR · Letter
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Interactive digital letter contact form"
              className="px-6 sm:px-10 lg:px-12 py-8 sm:py-10 space-y-8"
            >
              {/* Honeypot spam protection preserved verbatim */}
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

              {/* Transparent Environment Notice when Resend is unconfigured */}
              {!emailDeliveryConfigured && (
                <div className="flex items-start gap-3 rounded-2xl border border-black/15 bg-[#E7E5DC] p-4 font-body text-xs sm:text-sm text-[#383631] leading-relaxed">
                  <Info
                    className="mt-0.5 size-4 shrink-0 text-[#0C0C0C]"
                    aria-hidden="true"
                  />
                  <p>
                    Live email dispatch via Resend is pending production
                    environment credentials in this deployment preview.
                    Validation and abuse checks remain active; you can email{" "}
                    <a
                      href={`mailto:${recipientEmail}`}
                      className="font-semibold text-[#0C0C0C] underline underline-offset-4 hover:opacity-75"
                    >
                      {recipientEmail}
                    </a>{" "}
                    directly at any time.
                  </p>
                </div>
              )}

              {/* Letter Greeting + Purpose Selection */}
              <div className="space-y-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0C0C0C]">
                  Hello {recipientName.split(" ")[0]},
                </p>

                <div className="space-y-2.5">
                  <p className="font-body text-base sm:text-lg text-[#2E2C28]">
                    I am writing to connect regarding:
                  </p>

                  <Controller
                    name="purpose"
                    control={control}
                    render={({ field }) => (
                      <div
                        role="radiogroup"
                        aria-label="Enquiry purpose"
                        aria-invalid={Boolean(errors.purpose)}
                        aria-describedby={
                          errors.purpose ? "contact-purpose-error" : undefined
                        }
                        className="flex flex-wrap gap-2"
                      >
                        {enquiryPurposes.map((purpose) => {
                          const active = field.value === purpose;
                          return (
                            <button
                              key={purpose}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => field.onChange(purpose)}
                              className={cn(
                                "px-4 py-2 rounded-full border font-mono text-xs transition-all cursor-pointer",
                                active
                                  ? "bg-[#0C0C0C] text-[#D0FF35] border-[#0C0C0C] font-bold shadow-xs -translate-y-0.5"
                                  : "bg-[#FAF8F5] text-[#35332E] border-black/18 hover:border-[#0C0C0C]"
                              )}
                            >
                              {purpose}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  />
                  {errors.purpose ? (
                    <p
                      id="contact-purpose-error"
                      role="alert"
                      className="font-mono text-xs text-red-700 font-semibold"
                    >
                      {errors.purpose.message}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Conversational Inline Underline Fields */}
              <div className="space-y-6 font-body text-base sm:text-lg text-[#262521] leading-loose">
                {/* Line 1: Name + Optional Company */}
                <div className="flex flex-col md:flex-row md:flex-wrap md:items-baseline gap-x-3 gap-y-5">
                  <label
                    htmlFor="contact-name"
                    className="shrink-0 font-medium text-[#0C0C0C]"
                  >
                    My name is
                  </label>
                  <div className="relative flex-1 min-w-[200px]">
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      onFocus={() => setFocusedField("name")}
                      {...register("name", {
                        onBlur: () =>
                          setFocusedField((prev) =>
                            prev === "name" ? null : prev
                          ),
                      })}
                      className="w-full bg-transparent border-b border-black/25 pb-1 font-heading text-base sm:text-lg font-semibold text-[#0C0C0C] placeholder:text-black/35 focus:outline-none"
                    />
                    {/* Animated focus underline */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#0C0C0C] transition-transform duration-300",
                        focusedField === "name" ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1 font-mono text-xs text-red-700 font-semibold leading-normal"
                      >
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  <label
                    htmlFor="contact-company"
                    className="shrink-0 text-[#4F4C46]"
                  >
                    from
                  </label>
                  <div className="relative flex-1 min-w-[190px]">
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="company or team (optional)"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={
                        errors.company ? "contact-company-error" : undefined
                      }
                      onFocus={() => setFocusedField("company")}
                      {...register("company", {
                        onBlur: () =>
                          setFocusedField((prev) =>
                            prev === "company" ? null : prev
                          ),
                      })}
                      className="w-full bg-transparent border-b border-black/25 pb-1 font-heading text-base sm:text-lg font-semibold text-[#0C0C0C] placeholder:text-black/35 focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#0C0C0C] transition-transform duration-300",
                        focusedField === "company" ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                    {errors.company ? (
                      <p
                        id="contact-company-error"
                        role="alert"
                        className="mt-1 font-mono text-xs text-red-700 font-semibold leading-normal"
                      >
                        {errors.company.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Line 2: Reply Email */}
                <div className="flex flex-col md:flex-row md:items-baseline gap-x-3 gap-y-3">
                  <label
                    htmlFor="contact-email"
                    className="shrink-0 font-medium text-[#0C0C0C]"
                  >
                    You can reach me back at
                  </label>
                  <div className="relative flex-1 min-w-[240px]">
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      onFocus={() => setFocusedField("email")}
                      {...register("email", {
                        onBlur: () =>
                          setFocusedField((prev) =>
                            prev === "email" ? null : prev
                          ),
                      })}
                      className="w-full bg-transparent border-b border-black/25 pb-1 font-mono text-sm sm:text-base font-semibold text-[#0C0C0C] placeholder:text-black/35 focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#0C0C0C] transition-transform duration-300",
                        focusedField === "email" ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1 font-mono text-xs text-red-700 font-semibold leading-normal"
                      >
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Line 3: Letter Message Body */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-xs uppercase tracking-[0.14em] text-[#55524B] font-semibold"
                    >
                      Letter Details
                    </label>
                    <span className="font-mono text-[10px] text-[#66635B]">
                      {watchedMessage.length} / 3000 chars
                    </span>
                  </div>

                  <div className="relative">
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Share a brief overview of your project, role, or engineering goals."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      onFocus={() => setFocusedField("message")}
                      {...register("message", {
                        onBlur: () =>
                          setFocusedField((prev) =>
                            prev === "message" ? null : prev
                          ),
                      })}
                      className="w-full rounded-2xl border border-black/15 bg-[#FAF8F5] p-4 sm:p-5 font-body text-sm sm:text-base text-[#0C0C0C] placeholder:text-black/35 leading-relaxed focus:outline-none focus:border-[#0C0C0C] transition-colors resize-y"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none block h-[2px] w-full origin-left bg-[#0C0C0C] transition-transform duration-300 rounded-full mt-1",
                        focusedField === "message" ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 font-mono text-xs text-red-700 font-semibold"
                      >
                        {errors.message.message}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Delivery Error / Status Feedback (Never fakes success on failure) */}
              <div aria-live="polite" aria-atomic="true">
                {status?.type === "error" ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-red-700/35 bg-red-500/10 p-4 font-body text-sm text-red-900"
                  >
                    <AlertCircle
                      className="mt-0.5 size-4 shrink-0 text-red-700"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                ) : status?.type === "success" ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-2xl border border-[#0C0C0C] bg-[#D0FF35]/40 p-4 font-body text-sm text-[#0C0C0C]"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-[#0C0C0C]"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                ) : null}
              </div>

              {/* Letter Sign-Off + Submit Button */}
              <div className="pt-4 border-t border-black/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66635B]">
                    Sincerely,
                  </span>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0C0C0C]">
                    {watchedName.trim() || "Your Signature"}
                  </p>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#55524B] pt-1">
                    <ShieldCheck className="size-3.5 text-[#0C0C0C]" aria-hidden="true" />
                    Rate-limited, schema-validated &amp; honeypot-protected
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#0C0C0C] px-8 py-4 font-mono text-xs sm:text-sm font-bold text-[#D0FF35] uppercase tracking-wider transition-all hover:bg-[#D0FF35] hover:text-[#0C0C0C] border border-[#0C0C0C] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending Letter...</span>
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" />
                      <span>Seal &amp; Send Letter</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
