"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Phone, User, Users } from "lucide-react";
import { pushEvent, queueLead } from "@/lib/tracking";
import { LIMITS, validateEnquiry } from "@/lib/validation";

// Short hero lead form: name, mobile and travellers. Sends a real enquiry
// to /api/enquiry and, once it is confirmed, opens the thank-you page.
const FORM_ID = "hero_quick";
const empty = { name: "", phone: "", travellers: "" };

export default function HeroQuickQuote() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | redirecting | error
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(0);
  const started = useRef(false);
  const formRef = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function onFocus(e) {
    if (started.current || !e.target.matches?.("input")) return;
    started.current = true;
    pushEvent("form_start", { form_id: FORM_ID });
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "submitting" || status === "redirecting") return;

    const result = validateEnquiry(values, [], { requireDate: false });
    // Travellers is required in this short form.
    const travellers = Number(values.travellers);
    if (!Number.isInteger(travellers) || travellers < 1 || travellers > LIMITS.travellersMax) {
      result.errors.travellers = `Enter between 1 and ${LIMITS.travellersMax} travellers.`;
    }
    if (Object.keys(result.errors).length) {
      setErrors(result.errors);
      pushEvent("form_error", { form_id: FORM_ID, error_type: "client_validation" });
      formRef.current?.querySelector(`[name="${Object.keys(result.errors)[0]}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          message: "Sent from the quick form at the top of the website.",
          company_website: formRef.current?.elements.namedItem("company_website")?.value || "",
          elapsedMs: Date.now() - startedAt.current,
          pageUrl: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok === true && data.enquiryId) {
        queueLead({ enquiryId: data.enquiryId, formId: FORM_ID, travellers });
        setStatus("redirecting");
        // Full page load so GTM page-view triggers fire on /thank-you
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- intentional hard navigation
        window.location.assign("/thank-you");
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerMessage(data.message || "Could not send. Please try again or call us.");
      setStatus("error");
      pushEvent("form_error", { form_id: FORM_ID, error_type: `server_${res.status}` });
    } catch {
      setServerMessage("Connection failed. Please try again or call us.");
      setStatus("error");
      pushEvent("form_error", { form_id: FORM_ID, error_type: "network" });
    }
  }

  const busy = status === "submitting" || status === "redirecting";
  const field =
    "h-12 w-full min-w-0 rounded-full border-0 bg-white pr-4 pl-11 text-[0.9375rem] text-ink outline-none focus:ring-2 focus:ring-orange aria-invalid:ring-2 aria-invalid:ring-[#ff8a80]";
  const icon = "pointer-events-none absolute top-1/2 left-4 size-[1.125rem] -translate-y-1/2 text-navy/60";
  const err = (name) =>
    errors[name] ? (
      <p id={`hq-${name}-error`} className="mt-1 pl-4 text-left text-xs font-medium text-[#ffd0cb]">
        {errors[name]}
      </p>
    ) : null;
  const fieldProps = (name) => ({
    id: `hq-${name}`,
    name,
    value: values[name],
    onChange,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `hq-${name}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocus={onFocus}
      noValidate
      aria-labelledby="quick-quote-title"
      data-track-location="hero_quick_form"
      className="relative rounded-3xl border border-white/25 bg-navy/35 p-6 text-center shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] backdrop-blur-md md:p-7"
    >
      <p id="quick-quote-title" className="text-xl leading-tight font-bold text-white md:text-2xl">
        Plan your Kashmir trip
      </p>
      <p className="mt-1.5 text-sm text-white/80">Share 3 details. We&apos;ll call you with a quote.</p>

      <div className="mt-5 space-y-3 text-left">
        <div>
          <label htmlFor="hq-name" className="sr-only">Your name</label>
          <div className="relative">
            <User aria-hidden="true" className={icon} />
            <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={LIMITS.name} placeholder="Your name" className={field} />
          </div>
          {err("name")}
        </div>
        <div>
          <label htmlFor="hq-phone" className="sr-only">Mobile number</label>
          <div className="relative">
            <Phone aria-hidden="true" className={icon} />
            <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="Mobile number" className={field} />
          </div>
          {err("phone")}
        </div>
        <div>
          <label htmlFor="hq-travellers" className="sr-only">Number of travellers</label>
          <div className="relative">
            <Users aria-hidden="true" className={icon} />
            <input
              {...fieldProps("travellers")}
              type="number"
              inputMode="numeric"
              min={1}
              max={LIMITS.travellersMax}
              placeholder="Number of travellers"
              className={field}
            />
          </div>
          {err("travellers")}
        </div>

        {/* Honeypot: hidden from people, often filled by bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="hq-company_website">Company website</label>
          <input id="hq-company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && serverMessage ? (
        <p role="alert" className="mt-3 rounded-xl bg-[#b3261e]/80 px-3 py-2 text-left text-xs text-white">
          {serverMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        data-cta="hero_quick_quote"
        className="btn btn-gold mt-5 w-full disabled:cursor-wait disabled:opacity-80"
      >
        {busy ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Get Free Quote"
        )}
      </button>

    </form>
  );
}
