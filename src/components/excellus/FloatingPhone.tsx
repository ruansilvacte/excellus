import { Phone } from "lucide-react";

export default function FloatingPhone() {
  return (
    <a
      href="tel:+16893063140"
      aria-label="Call (689) 306-3140"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-[60] group flex items-center gap-2 md:gap-3 pl-4 pr-5 md:pl-5 md:pr-6 h-12 md:h-14 rounded-full text-white shadow-[0_12px_32px_-8px_rgba(184,134,11,0.6)] border border-white/20 backdrop-blur-sm hover:brightness-110 hover:scale-[1.03] transition-all duration-300"
      style={{ background: "linear-gradient(135deg, #b8860b 0%, #8b6508 100%)" }}
    >
      <span className="relative flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-white/15">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/30 opacity-75 animate-ping" />
        <Phone className="h-4 w-4 md:h-[18px] md:w-[18px] relative" strokeWidth={2} />
      </span>
      <span className="text-xs md:text-sm font-light tracking-wide">(689) 306-3140</span>
    </a>
  );
}
