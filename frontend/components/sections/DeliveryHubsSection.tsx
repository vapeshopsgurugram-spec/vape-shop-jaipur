import { CheckCircle2, MapPin } from "lucide-react";
import { deliveryHubHighlights } from "@/config/catalog";

export function DeliveryHubsSection() {
  return (
    <section className="bg-white py-14 sm:py-16 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#097883]">
            JAIPUR EXPRESS COVERAGE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Delivered Across Jaipur
          </h2>
          <p className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
            <span
              className="h-2 w-2 rounded-full bg-[#097883]"
              aria-hidden="true"
            />
            <span>Same-Day Courier Dispatch • Discreet &amp; QR Verified</span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {deliveryHubHighlights.map((hub) => (
            <article
              key={hub.area}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#097883]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#097883]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Jaipur Zone
                    </span>
                  </div>
                  <span className="rounded-lg border border-[#097883]/25 bg-[#e6f4f5] px-2.5 py-1 text-[11px] font-bold text-[#097883]">
                    {hub.eta}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-extrabold text-slate-900">
                  {hub.area}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {hub.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <p className="text-xs font-medium text-slate-500">
                  <strong className="text-slate-700">Key Landmarks:</strong>{" "}
                  {hub.landmarks}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#097883]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{hub.verificationNote}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
