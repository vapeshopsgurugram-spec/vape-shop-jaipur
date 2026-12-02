"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import { jaipurNeighborhoods } from "@/config/catalog";
import {
  contactEmail,
  contactPhone,
  getWhatsAppHref,
  whatsappNumber,
} from "@/config/seo";

export function ContactSection() {
  const [name, setName] = useState("");
  const [locality, setLocality] = useState("Malviya Nagar");
  const [productInterest, setProductInterest] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!productInterest.trim()) {
      setError("Please enter the device, pod, or flavor you are looking for.");
      return;
    }

    const composed = `Hi Vape Shop Jaipur, my name is ${name.trim()}. Locality: ${locality}. Looking for: ${productInterest.trim()}.${
      notes.trim() ? ` Notes: ${notes.trim()}` : ""
    }`;

    setSubmittedMessage(composed);
  };

  return (
    <section
      id="contact"
      className="bg-white py-14 sm:py-16 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#097883]">
              FAST ORDER &amp; STOCK CHECK
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Order or Enquire for{" "}
              <span className="text-[#097883]">Jaipur Delivery</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Confirm live flavor availability, device recommendations, and
              exact 30–60 minute courier dispatch timing for your Jaipur
              neighborhood.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-[#097883]"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-slate-700">
                  <strong className="block font-bold text-slate-900">
                    Adult Age Verification (21+)
                  </strong>
                  Products are strictly for adult customers of legal age in
                  accordance with local regulations.
                </div>
              </div>

              {contactPhone && (
                <a
                  href={`tel:${contactPhone}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 transition hover:border-[#097883]"
                >
                  <Phone className="h-4 w-4 text-[#097883]" aria-hidden="true" />
                  <span>{contactPhone}</span>
                </a>
              )}

              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 transition hover:border-[#097883]"
                >
                  <Mail className="h-4 w-4 text-[#097883]" aria-hidden="true" />
                  <span>{contactEmail}</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#097883] focus:outline-none focus:ring-2 focus:ring-[#097883]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-locality"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Jaipur Locality *
                  </label>
                  <select
                    id="contact-locality"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#097883] focus:outline-none focus:ring-2 focus:ring-[#097883]/20"
                  >
                    {jaipurNeighborhoods.map((area) => (
                      <option key={area.name} value={area.name}>
                        {area.name} ({area.eta})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-product"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Device / Brand / Flavor *
                </label>
                <input
                  id="contact-product"
                  type="text"
                  required
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  placeholder="e.g. Elf Bar BC5000, Caliburn G3 Pro, Pod Salt..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#097883] focus:outline-none focus:ring-2 focus:ring-[#097883]/20"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Delivery Instructions (Optional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Landmark, preferred delivery window, or coil resistance question..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#097883] focus:outline-none focus:ring-2 focus:ring-[#097883]/20"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700"
                >
                  {error}
                </p>
              )}

              {submittedMessage && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-[#097883]/30 bg-[#e6f4f5] p-4 text-xs text-slate-800"
                >
                  <p className="font-bold text-[#097883]">
                    Inquiry prepared!
                  </p>
                  <p className="mt-1 text-slate-700">{submittedMessage}</p>
                  {whatsappNumber ? (
                    <a
                      href={getWhatsAppHref(submittedMessage)}
                      className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#097883] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065860]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  ) : (
                    <p className="mt-2 text-[11px] text-slate-600">
                      Configure <code className="font-mono">NEXT_PUBLIC_WHATSAPP_NUMBER</code> in{" "}
                      <code className="font-mono">.env.local</code> to enable
                      one-click WhatsApp dispatch.
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#097883] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#065860]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Quick Order Inquiry</span>
                </button>
                <span className="text-xs text-slate-500">
                  Discreet packaging • QR verified stock
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
