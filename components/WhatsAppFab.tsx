import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export default function WhatsAppFab() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi WhatsApp GarutNet"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 font-bold text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.7)] transition hover:scale-105 hover:brightness-105"
    >
      <MessageCircle size={22} />
      <span className="hidden text-[14px] sm:inline">Chat GarutNet</span>
    </a>
  );
}
