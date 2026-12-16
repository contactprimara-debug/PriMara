"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import HoneypotField from "@/components/HoneypotField";

/* Short above-the-fold lead form (name + phone). Same endpoint and success
   path as every other lead form: POST /api/contact -> Command Center intake ->
   sheet -> /thank-you (generate_lead fires there). Card #1312. */
export default function HeroLeadForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const sending = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setPending(true);
    setError("");
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setPending(false);
      sending.current = false;
    }
  }

  return (
    <form className="rh-hform rh-up" style={{ animationDelay: "0.1s" }} onSubmit={onSubmit} action="/api/contact" method="POST" noValidate aria-label="Request a call back">
      <HoneypotField />
      <div className="rh-hform-row">
        <label className="rh-sr" htmlFor="hero-name">Your name</label>
        <input id="hero-name" name="name" type="text" required autoComplete="name" placeholder="Your name" />
        <label className="rh-sr" htmlFor="hero-phone">Phone number</label>
        <input id="hero-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="Phone number" />
      </div>
      {error && <p className="rh-hform-err" role="alert">{error}</p>}
      <button type="submit" className="rh-btn rh-hform-btn" disabled={pending} data-cta="home-hero-form">
        {pending ? "Sending…" : "Request a free audit call"} <span aria-hidden="true">↗</span>
      </button>
      <p className="rh-hform-fine">
        By submitting, you agree Primara may call or text you about your request. Msg &amp; data rates may apply. Reply STOP to opt out.{" "}
        <Link prefetch={false} href="/sms-terms">SMS Terms</Link> · <Link prefetch={false} href="/privacy">Privacy</Link>
      </p>
    </form>
  );
}
