import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/business";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#1f9d55] px-4 py-3.5 text-primary-foreground shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-1 sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="max-w-0 overflow-hidden text-xs uppercase tracking-[0.2em] opacity-0 transition-all duration-500 group-hover:max-w-[8rem] group-hover:opacity-100 sm:max-w-[8rem] sm:opacity-100">
        Chat With Us
      </span>
    </a>
  );
}
