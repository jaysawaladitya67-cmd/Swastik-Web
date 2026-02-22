import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/919876543210?text=Hi%20Swastik%20Handloom!"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 animate-float"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={26} fill="white" />
  </a>
);

export default WhatsAppButton;
