import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/62817770048?text=Halo%20EasyLegal%2C%20saya%20ingin%20konsultasi%20gratis%20mengenai%20legalitas%20usaha."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Konsultan Hukum EasyLegal via WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline">Chat Konsultan</span>
    </a>
  );
};
