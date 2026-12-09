import { getWhatsAppHref } from "@/config/seo";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppHref(
        "Hi Vape Shop Jaipur, I would like to place an order or check live stock."
      )}
      data-whatsapp-link=""
      data-whatsapp-text="Hi Vape Shop Jaipur, I would like to place an order or check live stock."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Vape Shop Jaipur"
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#097883] px-4 py-3 text-xs font-bold text-white shadow-lg ring-2 ring-white transition hover:scale-105 hover:bg-[#065860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#097883] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5 sm:text-sm"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.27h.01c5.52 0 9.99-4.47 9.99-9.99C22.03 6.47 17.56 2 12.03 2Zm5.83 14.17c-.25.7-1.43 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.73-.64-3.04-1.31-5.03-4.38-5.18-4.58-.15-.2-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.53-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp Order</span>
    </a>
  );
}
