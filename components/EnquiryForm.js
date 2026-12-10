"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { SELECT_EVENT } from "@/components/QuoteButton";
import { packageOptions } from "@/data/packages";
import { pushEvent, queueLead } from "@/lib/tracking";
import { LIMITS, validateEnquiry } from "@/lib/validation";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site";

const allowed = packageOptions.map((o) => o.value);
// "Today" depends on the visitor clock, so it is set on the DOM after mount
// rather than during prerender.
function setMinToday(el) {
  if (!el) return;
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  el.min = d.toISOString().slice(0, 10);
}

const empty = { name: "", phone: "", travelDate: "", travellers: "", packagePreference: "", message: "" };

// Merges prefill from a button (package, note, date, travellers) into values.
function applyPrefill(v, detail) {
  const { packageSlug, note, travelDate, travellers } = detail || {};
  return {
    ...v,
    travelDate: travelDate || v.travelDate,
    travellers: travellers ? String(travellers) : v.travellers,
    packagePreference: packageSlug && allowed.includes(packageSlug) ? packageSlug : v.packagePreference,
    message: note && !v.message.includes(note) ? (v.message ? `${v.message}
${note}` : note) : v.message,
  };
}

// idPrefix keeps ids unique when the popup form and the section form are both
// on the page. `listen` makes the section form accept prefill events.
export default function EnquiryForm({ idPrefix = "enq", formId = "enquiry", initial, listen = true, onClose }) {
  const [values, setValues] = useState(() => applyPrefill(empty, initial));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(0);
  const started = useRef(false);
  const formRef = useRef(null);
  const successRef = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();

    if (!listen) return;

    function onPrefill(e) {
      setValues((v) => applyPrefill(v, e.detail));
      setStatus((s) => (s === "success" ? "idle" : s));
    }
    window.addEventListener(SELECT_EVENT, onPrefill);
    return () => window.removeEventListener(SELECT_EVENT, onPrefill);
  }, [listen]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function onChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function onFocus(e) {
    // Count only real field focus, not the popup close button.
    if (!e.target.matches?.("input, select, textarea")) return;
    if (started.current) return;
    started.current = true;
    pushEvent("form_start", { form_id: formId });
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "submitting" || status === "redirecting") return;

    const result = validateEnquiry(values, allowed);
    if (!result.valid) {
      setErrors(result.errors);
      pushEvent("form_error", { form_id: formId, error_type: "client_validation" });
      const firstInvalid = Object.keys(result.errors)[0];
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    const honeypot = formRef.current?.elements.namedItem("company_website")?.value || "";

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company_website: honeypot,
          elapsedMs: Date.now() - startedAt.current,
          pageUrl: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));

      // Lead conversion fires only on a confirmed, saved enquiry.
      if (res.ok && data.ok === true && data.enquiryId) {
        queueLead({
          enquiryId: data.enquiryId,
          formId,
          packagePreference: values.packagePreference,
          travellers: values.travellers ? Number(values.travellers) : undefined,
        });
        setStatus("redirecting");
        // Close the popup first: the previous page stays mounted (hidden) after
        // navigation, and an open dialog would keep the page scroll-locked.
        onClose?.();
        // Full page load so GTM page-view triggers fire on /thank-you
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- intentional hard navigation
        window.location.assign("/thank-you");
        return;
      }

      if (data.errors) setErrors(data.errors);
      setServerMessage(
        data.message || "Your enquiry could not be sent. Check your details and try again, or message us on WhatsApp."
      );
      setStatus("error");
      pushEvent("form_error", { form_id: formId, error_type: `server_${res.status}` });
    } catch {
      setServerMessage("Your enquiry could not be sent because the connection failed. Try again, or message us on WhatsApp.");
      setStatus("error");
      pushEvent("form_error", { form_id: formId, error_type: "network" });
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[30rem] flex-col items-start justify-center rounded-3xl bg-white p-7 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] outline-none md:p-10"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-orange/15">
          <CheckCircle2 aria-hidden="true" className="size-8 text-orange" strokeWidth={1.75} />
        </span>
        <h3 className="mt-5 text-3xl">Enquiry sent</h3>
        <p className="mt-3 max-w-sm text-muted">
          Thank you. We have received your details and will contact you shortly with your Kashmir
          holiday quotation.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {onClose ? (
            <button type="button" onClick={onClose} className="btn btn-gold min-h-11">
              Close
            </button>
          ) : null}
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline min-h-11">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const fieldProps = (name) => ({
    id: `${idPrefix}-${name}`,
    name,
    value: values[name],
    onChange,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${idPrefix}-${name}-error` : undefined,
  });

  const errorText = (name) =>
    errors[name] ? (
      <p id={`${idPrefix}-${name}-error`} className="mt-1.5 text-sm text-[#b3261e]">
        {errors[name]}
      </p>
    ) : null;

  const labelCls = "mb-0.5 block text-xs font-medium text-navy md:mb-1 md:text-[0.8125rem]";
  const inputCls =
    "field min-h-11 rounded-xl border-line bg-ivory/70 py-2 pl-11 focus:bg-white aria-invalid:border-[#b3261e] aria-invalid:bg-[#b3261e]/[0.03]";
  const iconCls = "pointer-events-none absolute top-1/2 left-4 size-[1.125rem] -translate-y-1/2 text-navy/50";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocus={onFocus}
      noValidate
      aria-labelledby={`${idPrefix}-form-title`}
      data-track-location="enquiry_form"
      className="rounded-3xl bg-white p-4 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] sm:p-5 md:p-7"
    >
      <div className="mb-3 flex items-center justify-between gap-4 border-b border-line pb-3 md:mb-4 md:pb-4">
        <div>
          <h3 id={`${idPrefix}-form-title`} className="text-xl md:text-2xl">Get your free quote</h3>
          <p className="mt-0.5 hidden text-sm text-muted sm:block">Takes less than a minute to fill.</p>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="-mr-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ivory text-navy ring-1 ring-line transition-colors hover:bg-orange/15"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        ) : (
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-orange/15">
            <Send aria-hidden="true" className="size-5 text-orange" />
          </span>
        )}
      </div>

      <div className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2 md:gap-y-3">
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-name`} className={labelCls}>Full name</label>
          <div className="relative">
            <User aria-hidden="true" className={iconCls} />
            <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={LIMITS.name} placeholder="Your name" required className={inputCls} />
          </div>
          {errorText("name")}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelCls}>Mobile number</label>
          <div className="relative">
            <Phone aria-hidden="true" className={iconCls} />
            <input
              {...fieldProps("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile"
              maxLength={16}
              required
              className={inputCls}
            />
          </div>
          {errorText("phone")}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-travelDate`} className={labelCls}>Travel date</label>
          <div className="relative">
            <CalendarDays aria-hidden="true" className={iconCls} />
            <input {...fieldProps("travelDate")} ref={setMinToday} type="date" required className={inputCls} />
          </div>
          {errorText("travelDate")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-message`} className={labelCls}>
            Additional message <span className="font-normal text-muted">(optional)</span>
          </label>
          <div className="relative">
            <MessageSquareText aria-hidden="true" className="pointer-events-none absolute top-3 left-4 size-[1.125rem] text-navy/50" />
            <textarea
              {...fieldProps("message")}
              rows={1}
              maxLength={LIMITS.message}
              placeholder="Hotel type, places to visit, occasion…"
              className={`${inputCls} resize-y md:min-h-[4.5rem]`}
            />
          </div>
          {errorText("message")}
        </div>

        {/* Honeypot: hidden from people, often filled by bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${idPrefix}-company_website`}>Company website</label>
          <input id={`${idPrefix}-company_website`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && serverMessage ? (
        <div role="alert" className="mt-5 rounded-xl border border-[#b3261e]/30 bg-[#b3261e]/5 p-4 text-sm text-[#8c1d18]">
          {serverMessage}{" "}
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            Open WhatsApp
          </a>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting" || status === "redirecting"}
        className="btn btn-gold mt-3 min-h-11 w-full text-base md:mt-4 md:min-h-12 disabled:cursor-wait disabled:opacity-80"
      >
        {status === "submitting" || status === "redirecting" ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Sending enquiry…
          </>
        ) : (
          "Get my free quote"
        )}
      </button>
      <p className="mt-2 text-center text-xs text-muted md:mt-2.5">
        <ShieldCheck aria-hidden="true" className="mr-1 inline size-3.5 align-[-2px]" />
        We use your details only to respond to this enquiry.{" "}
        <a href="/privacy-policy" className="underline">Privacy policy</a>
      </p>
    </form>
  );
}
