import { CheckCircle2, Star } from "lucide-react";

interface ReviewCard {
  initial: string;
  name: string;
  locality: string;
  product: string;
  quote: string;
  timeAgo: string;
}

const jaipurReviews: ReviewCard[] = [
  {
    initial: "R",
    name: "Rahul M.",
    locality: "Malviya Nagar, Jaipur",
    product: "Elfbar BC5000",
    quote:
      "Ordered the Elfbar BC5000 Grape Energy around 3 PM and received it in Malviya Nagar by 3:35 PM. Scanned the QR code on the box and it verified 100% genuine on the official brand site. Best vape store in Jaipur!",
    timeAgo: "Yesterday",
  },
  {
    initial: "A",
    name: "Arjun K.",
    locality: "C-Scheme, Jaipur",
    product: "Uwell Caliburn G3 Pro",
    quote:
      "Really smooth ordering experience on WhatsApp. The plain discreet packaging was tamper-proof and delivered within 30 minutes to my C-Scheme office. The support team answered my pod resistance questions quickly.",
    timeAgo: "2 days ago",
  },
  {
    initial: "V",
    name: "Vikram S.",
    locality: "Vaishali Nagar, Jaipur",
    product: "Lost Mary MT35000",
    quote:
      "I liked the variety of devices in stock and how easy it was to order. The Lost Mary Turbo has great flavor and the dynamic screen keeps track of juice levels. Delivery in Vaishali Nagar was under 35 minutes.",
    timeAgo: "3 days ago",
  },
  {
    initial: "P",
    name: "Pooja M.",
    locality: "Raja Park, Jaipur",
    product: "iGET 10000 Puffs",
    quote:
      "Fast delivery right near Pink Square in Raja Park. Original iGET device with scratch-off verification seal. Battery lasts remarkably long and flavor stays consistent. Highly recommended!",
    timeAgo: "4 days ago",
  },
  {
    initial: "A",
    name: "Aman S.",
    locality: "Mansarovar, Jaipur",
    product: "Nasty Bolt 50K",
    quote:
      "The dual switch flavor on the Nasty 50K is top notch. Ordered late in the evening and their rider arrived in 30 minutes in Mansarovar. Paid via UPI on doorstep. Super reliable service.",
    timeAgo: "5 days ago",
  },
  {
    initial: "R",
    name: "Rohan B.",
    locality: "Tonk Road, Jaipur",
    product: "Geekvape B60",
    quote:
      "Genuine Geekvape Aegis Boost 2 kit with authentic warranty card inside. Excellent build quality, zero leakage, and fast delivery to Tonk Road.",
    timeAgo: "5 days ago",
  },
];

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-white py-14 sm:py-16 border-b border-slate-200 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#097883]">
            REVIEWS
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Loved across Jaipur
          </h2>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-0.5 text-[#097883]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-[#097883]" />
              ))}
            </span>
            <strong className="text-slate-900">5.0</strong>
            <span className="text-slate-300">•</span>
            <span>Verified Jaipur Customer Feedback</span>
          </div>
        </div>

        {/* 3x2 Review Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jaipurReviews.map((review) => (
            <article
              key={`${review.name}-${review.product}`}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition hover:border-[#097883]/60 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#097883]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#097883]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    {review.product}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600 italic sm:text-sm">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#097883] text-xs font-extrabold text-white">
                    {review.initial}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-bold text-slate-900">
                      <span>{review.name}</span>
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#097883]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Verified Buyer • {review.locality}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">
                  {review.timeAgo}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
