import { MessageCircle } from "lucide-react";

// Floating WhatsApp shortcut. Demo number — replace with the client's real one.
export function WhatsAppButton({ label }: { label: string }) {
  return (
    <a
      href="https://wa.me/96500000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}
