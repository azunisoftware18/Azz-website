import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingContactActions() {
  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-center gap-4 sm:right-6">
      <label className="hidden sm:flex items-center gap-3 bg-white text-slate-800 px-3 py-2.5 rounded-2xl shadow-xl border border-slate-200 text-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Have a question? Let's talk!
      </label>

      <a
        href="https://wa.me/917412066477"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Azzunique on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00c875] text-white shadow-[0_10px_30px_rgba(0,200,117,0.3)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105 animate-bounce"
      >
        <FaWhatsapp size={22} />
      </a>
    </div>
  );
}
