import { Clock, Package, ShieldCheck } from "lucide-react";

const pillars = [
  {
    title: "100% Genuine Guaranteed",
    description:
      "Scan the security hologram scratch sticker on every product package directly on the official brand verification portal.",
    icon: ShieldCheck,
  },
  {
    title: "30–60 Mins Express Delivery",
    description:
      "Need it today? Our local Jaipur express courier network dispatches straight to your doorstep across major sectors.",
    icon: Clock,
  },
  {
    title: "100% Discreet Packaging",
    description:
      "Orders are packed in completely plain, secure, unbranded packaging with tamper-evident seals to protect your privacy.",
    icon: Package,
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="bg-slate-50/70 py-14 sm:py-16 border-b border-slate-200 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#097883]">
            UNMATCHED QUALITY
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Why We Are Jaipur&apos;s Trusted Choice
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Every single piece is backed by our zero-counterfeit commitment and
            genuine manufacturer QR verification.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#097883]/60 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f4f5] text-[#097883]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
