"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type Ref } from "react";
import { appendParams, getAttribution } from "@/lib/attribution";
import {
  PACK_OPTIONS,
  RADIUS,
  REVENUE,
  TYPES,
  declineReason,
  isEmail,
  isUsPhone,
  isZip,
  type Decline,
  type Option,
} from "@/lib/quiz";

const QUESTIONS = [
  "What kind of flooring business do you run?",
  "What do you bring in a month, on average?",
  "Where do you install?",
  "How many leads do you want to start with?",
  "You're a fit. Who's the call with?",
] as const;

const DECLINE_COPY: Record<Decline, { heading: string; body: string }> = {
  revenue: {
    heading: "We're not the right fit yet.",
    body: "Our smallest pack is $2,000 upfront. Under $20K a month, that's a big bet on one thing, and we'd rather not sell it to you. Come back when you're past $20K and we'll talk.",
  },
  type: {
    heading: "This one's just for flooring.",
    body: "Right now we only get leads for flooring contractors in the US. Thanks for checking us out.",
  },
};

type Step = 1 | 2 | 3 | 4 | 5;

type Answers = {
  type?: string;
  revenue?: string;
  zip: string;
  radius?: string;
  pack?: string;
  name: string;
  email: string;
  phone: string;
  smsConsent: boolean;
  website: string;
};

const EMPTY: Answers = {
  zip: "",
  name: "",
  email: "",
  phone: "",
  smsConsent: false,
  website: "",
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default function QuizCard() {
  const headingId = useId();
  const zipErrorId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const phoneErrorId = useId();
  const submitErrorId = useId();

  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const firstRender = useRef(true);
  const advancing = useRef(false);

  const [step, setStep] = useState<Step>(1);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [decline, setDecline] = useState<Decline | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [zipError, setZipError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [fadeKey, setFadeKey] = useState(0);

  const progress = decline ? 100 : step * 20;

  useEffect(() => {
    const onShow = () => setSending(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    const card = cardRef.current;
    if (!card) return;
    if (card.getBoundingClientRect().top < 0) {
      card.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [step, decline, fadeKey]);

  async function flashThen(next: () => void) {
    if (advancing.current) return;
    advancing.current = true;
    if (!prefersReducedMotion()) await wait(150);
    next();
    setFlash(null);
    setFadeKey((k) => k + 1);
    advancing.current = false;
  }

  function goTo(next: Step) {
    setDecline(null);
    setStep(next);
  }

  async function chooseType(value: string) {
    setFlash(value);
    setAnswers((a) => ({ ...a, type: value }));
    await flashThen(() => {
      if (declineReason({ type: value })) setDecline("type");
      else goTo(2);
    });
  }

  async function chooseRevenue(value: string) {
    setFlash(value);
    setAnswers((a) => ({ ...a, revenue: value }));
    await flashThen(() => {
      if (declineReason({ type: answers.type, revenue: value })) setDecline("revenue");
      else goTo(3);
    });
  }

  async function chooseRadius(value: string) {
    setAnswers((a) => ({ ...a, radius: value }));
    setFlash(value);
    if (!isZip(answers.zip)) {
      setZipError(true);
      zipRef.current?.focus();
      return;
    }
    setZipError(false);
    await flashThen(() => goTo(4));
  }

  async function onZipChange(raw: string) {
    const zip = raw.replace(/\D/g, "").slice(0, 5);
    setAnswers((a) => ({ ...a, zip }));
    if (zipError && isZip(zip)) setZipError(false);
    if (isZip(zip) && answers.radius) {
      setFlash(answers.radius);
      await flashThen(() => goTo(4));
    }
  }

  async function choosePack(value: string) {
    setFlash(value);
    setAnswers((a) => ({ ...a, pack: value }));
    await flashThen(() => goTo(5));
  }

  function goBack() {
    setFlash(null);
    if (decline === "type") {
      setAnswers((a) => ({ ...a, type: undefined }));
      setDecline(null);
      setStep(1);
      setFadeKey((k) => k + 1);
      return;
    }
    if (decline === "revenue") {
      setAnswers((a) => ({ ...a, revenue: undefined }));
      setDecline(null);
      setStep(2);
      setFadeKey((k) => k + 1);
      return;
    }
    if (step > 1) {
      setStep((s) => (s - 1) as Step);
      setFadeKey((k) => k + 1);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const nameOk = answers.name.trim().length > 0;
    const emailOk = isEmail(answers.email);
    const phoneOk = isUsPhone(answers.phone);
    setNameError(!nameOk);
    setEmailError(!emailOk);
    setPhoneError(!phoneOk);
    setSubmitError(false);
    if (!nameOk) {
      nameRef.current?.focus();
      return;
    }
    if (!emailOk) {
      emailRef.current?.focus();
      return;
    }
    if (!phoneOk) {
      phoneRef.current?.focus();
      return;
    }

    setSending(true);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          type: answers.type,
          revenue: answers.revenue,
          zip: answers.zip,
          radius: answers.radius,
          pack: answers.pack,
          name: answers.name.trim(),
          email: answers.email.trim(),
          phone: answers.phone.trim(),
          smsConsent: answers.smsConsent,
          website: answers.website,
          ...getAttribution(),
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error("quiz failed");
      window.location.assign(
        appendParams("/book", {
          name: answers.name.trim(),
          email: answers.email.trim(),
          phone: answers.phone.trim(),
          ...getAttribution(),
        }),
      );
    } catch {
      setSubmitError(true);
      setSending(false);
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <div
      ref={cardRef}
      className="scroll-mt-4 rounded-2xl border border-line bg-paper p-[18px_16px] shadow-[0_12px_40px_-18px_rgba(10,10,10,0.28)] lg:p-7"
    >
      {decline ? (
        <div key={`decline-${fadeKey}`} className="quiz-step">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-center text-[22px] leading-snug font-bold tracking-[-0.03em] outline-none"
          >
            {DECLINE_COPY[decline].heading}
          </h2>
          <p className="mt-4 text-center text-[16px] leading-relaxed text-ink/80">
            {DECLINE_COPY[decline].body}
          </p>
          <button
            type="button"
            onClick={goBack}
            className="mt-6 text-[13px] text-mute underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Tapped the wrong one? Go back
          </button>
        </div>
      ) : (
        <div key={`step-${step}-${fadeKey}`} className="quiz-step">
          <div className="flex items-baseline justify-between gap-3 text-[13px]">
            <p className="font-medium text-ink">Question {step} of 5</p>
            <p className="font-medium text-mute">{progress}%</p>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#ececec]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label={`Question ${step} of 5`}
          >
            <div className="h-full bg-ink transition-[width] duration-200" style={{ width: `${progress}%` }} />
          </div>

          <h2
            id={headingId}
            ref={headingRef}
            tabIndex={-1}
            className="mt-4 text-center text-[22px] leading-snug font-bold tracking-[-0.03em] outline-none"
          >
            {QUESTIONS[step - 1]}
          </h2>

          {step === 1 && (
            <OptionList
              options={TYPES}
              selected={flash ?? answers.type}
              onSelect={chooseType}
            />
          )}

          {step === 2 && (
            <OptionList
              options={REVENUE}
              selected={flash ?? answers.revenue}
              onSelect={chooseRevenue}
            />
          )}

          {step === 3 && (
            <div className="mt-5">
              <label htmlFor="quiz-zip" className="block text-[13px] font-medium">
                Your shop or home base ZIP
              </label>
              <input
                ref={zipRef}
                id="quiz-zip"
                name="zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={answers.zip}
                onChange={(e) => void onZipChange(e.target.value)}
                aria-invalid={zipError}
                aria-describedby={zipError ? zipErrorId : undefined}
                className="mt-2 h-[52px] w-full rounded-xl border-[1.5px] border-line bg-paper px-4 text-[16px] outline-none focus-visible:border-ink"
              />
              {zipError && (
                <p id={zipErrorId} className="mt-2 text-[13px] text-ink">
                  Add your 5-digit ZIP first. We only work in the US.
                </p>
              )}
              <p className="mt-5 text-[15px] font-medium">How far will you drive for a job?</p>
              <OptionList
                options={RADIUS}
                selected={flash ?? answers.radius}
                onSelect={chooseRadius}
                className="mt-3"
              />
            </div>
          )}

          {step === 4 && (
            <>
              <OptionList
                options={PACK_OPTIONS}
                selected={flash ?? answers.pack}
                onSelect={choosePack}
              />
              <p className="mt-4 text-center text-[13px] text-mute">You&apos;re not buying anything here.</p>
            </>
          )}

          {step === 5 && (
            <form className="relative mt-3" onSubmit={(e) => void submit(e)} noValidate>
              <p className="text-center text-[15px] leading-snug text-ink/75">
                Next, you&apos;ll pick a time. It&apos;s 20 minutes on Google Meet.
              </p>

              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="quiz-website">Website</label>
                <input
                  id="quiz-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={answers.website}
                  onChange={(e) => setAnswers((a) => ({ ...a, website: e.target.value }))}
                />
              </div>

              <Field
                ref={nameRef}
                id="quiz-name"
                label="Full name"
                autoComplete="name"
                value={answers.name}
                error={nameError ? "Add your name." : undefined}
                errorId={nameErrorId}
                onChange={(name) => {
                  setAnswers((a) => ({ ...a, name }));
                  if (nameError) setNameError(false);
                }}
              />
              <Field
                ref={emailRef}
                id="quiz-email"
                label="Email"
                type="email"
                autoComplete="email"
                value={answers.email}
                error={emailError ? "That email doesn't look right." : undefined}
                errorId={emailErrorId}
                onChange={(email) => {
                  setAnswers((a) => ({ ...a, email }));
                  if (emailError) setEmailError(false);
                }}
              />
              <Field
                ref={phoneRef}
                id="quiz-phone"
                label="Mobile number"
                type="tel"
                autoComplete="tel"
                value={answers.phone}
                error={phoneError ? "Add a 10-digit US number." : undefined}
                errorId={phoneErrorId}
                onChange={(phone) => {
                  setAnswers((a) => ({ ...a, phone }));
                  if (phoneError) setPhoneError(false);
                }}
              />

              <label className="mt-4 flex items-start gap-3 text-[13px] leading-snug text-ink/80">
                <input
                  type="checkbox"
                  checked={answers.smsConsent}
                  onChange={(e) => setAnswers((a) => ({ ...a, smsConsent: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                />
                <span>Text me about my call too. Message and data rates may apply. Reply STOP to opt out.</span>
              </label>

              <button
                type="submit"
                disabled={sending}
                className="btn mt-5 inline-flex h-14 w-full items-center justify-center bg-ink px-8 text-[15px] font-medium text-paper disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {sending ? "Opening the calendar…" : "Pick a time"}
              </button>

              {submitError && (
                <p id={submitErrorId} className="mt-3 text-[13px] leading-snug">
                  That didn&apos;t go through. Try again, or{" "}
                  <Link href="/book" className="underline underline-offset-4">
                    go straight to the calendar
                  </Link>
                  .
                </p>
              )}

              <p className="mt-4 text-[12px] leading-relaxed text-mute">
                We&apos;ll call or email you about this request. See our{" "}
                <Link href="/privacy-policy" className="underline underline-offset-4">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/sms-terms" className="underline underline-offset-4">
                  SMS Terms
                </Link>
                .
              </p>
            </form>
          )}

          {step > 1 && (
            <button
              type="button"
              onClick={goBack}
              className="mt-4 text-[13px] text-mute underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Back
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function OptionList({
  options,
  selected,
  onSelect,
  className = "mt-4",
}: {
  options: Option[];
  selected?: string;
  onSelect: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {options.map((option) => {
        const pressed = selected === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={pressed}
            onClick={() => onSelect(option.value)}
            className={`flex h-14 items-center justify-between gap-3 rounded-xl border-[1.5px] px-4 text-left text-[16px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              pressed
                ? "border-ink bg-ink text-paper"
                : "border-line bg-paper text-ink hover:border-ink/50"
            }`}
          >
            <span>{option.label}</span>
            {option.hint && (
              <span className={`shrink-0 text-[13px] ${pressed ? "text-paper/80" : "text-mute"}`}>
                {option.hint}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function Field({
  ref,
  id,
  label,
  value,
  onChange,
  error,
  errorId,
  type = "text",
  autoComplete,
}: {
  ref: Ref<HTMLInputElement>;
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  errorId: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <div className="mt-4">
      <label htmlFor={id} className="block text-[13px] font-medium">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="mt-2 h-[52px] w-full rounded-xl border-[1.5px] border-line bg-paper px-4 text-[16px] outline-none focus-visible:border-ink"
      />
      {error && (
        <p id={errorId} className="mt-2 text-[13px]">
          {error}
        </p>
      )}
    </div>
  );
}
