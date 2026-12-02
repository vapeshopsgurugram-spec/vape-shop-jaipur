import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";

const highlights = [
  {
    title: "100% Authentic",
    description:
      "Original products sourced from authorized channels with verifiable scratch QR codes.",
    icon: ShieldCheck,
    featured: false,
  },
  {
    title: "Same-Day Support",
    description:
      "Quick replies on WhatsApp & 30–60 mins express courier dispatch across Jaipur pin codes.",
    icon: Zap,
    featured: false,
  },
  {
    title: "Curated Range",
    description:
      "Best-selling devices & rich imported flavors, always stocked and ready to ship in Jaipur.",
    icon: CheckCircle2,
    featured: true,
  },
];

export function AboutSection() {
  return (
    <section
      id="brands"
      className="bg-white py-14 sm:py-16 border-b border-slate-200 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#097883]">
              ABOUT US
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Vape Shop Jaipur – Premium Vapes,{" "}
              <span className="text-[#097883]">Pods &amp; E-Liquids</span>
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Welcome to{" "}
                <strong className="font-semibold text-slate-900">
                  Vape Shop Jaipur
                </strong>
                , a dedicated destination for adult customers looking for a
                curated range of disposable vapes, refillable pod systems, and
                e-liquids in Jaipur. We focus on genuine factory-sealed
                products, clear device details, scannable QR authentication, and
                responsive customer support.
              </p>
              <p>
                Our collection includes popular international brands such as{" "}
                <strong className="font-semibold text-slate-900">
                  Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty
                  Bolt, iGET, and Pod Salt
                </strong>
                . Whether you are searching for disposable vapes in Jaipur,
                refillable vape pods, nicotine salts, or replacement mesh coils,
                our catalog is organized for fast discovery.
              </p>
              <p>
                We serve customers across Jaipur—including{" "}
                <strong className="font-semibold text-slate-900">
                  Malviya Nagar, C-Scheme, Vaishali Nagar, Mansarovar, Raja
                  Park, MI Road, Tonk Road, Bani Park, and Jagatpura
                </strong>
                —with fast same-day local delivery (within 30–60 mins),
                tamper-evident discreet packaging, and attentive assistance.
              </p>
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="space-y-4 lg:col-span-5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 rounded-2xl border p-5 transition ${
                    item.featured
                      ? "border-[#097883] bg-[#f2fbfb] shadow-xs"
                      : "border-slate-200 bg-slate-50/70 hover:border-[#097883]/50"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      item.featured
                        ? "bg-[#097883] text-white"
                        : "bg-[#e6f4f5] text-[#097883]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
