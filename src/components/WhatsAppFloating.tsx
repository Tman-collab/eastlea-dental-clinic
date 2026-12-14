import React from 'react';
import { getWhatsAppUrl } from '../data/treatments';
import { WhatsAppIcon } from './icons';

interface WhatsAppFloatingProps {
  customMessage?: string;
}

export const WhatsAppFloating: React.FC<WhatsAppFloatingProps> = ({
  customMessage = 'Hi Eastlea Dental Clinic, I have an inquiry or would like to book an appointment',
}) => {
  return (
    <aside aria-label="Quick contact widget" className="fixed bottom-20 md:bottom-6 right-3.5 sm:right-6 z-40">
      <a
        href={getWhatsAppUrl(customMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Eastlea Dental Clinic"
        className="relative group w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-500"
      >
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-300 rounded-full border-2 border-white" />
        <WhatsAppIcon size={24} className="text-white drop-shadow-xs" />
        
        {/* Desktop Hover Label */}
        <span className="hidden md:group-hover:inline-flex items-center absolute right-full mr-2.5 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded-md whitespace-nowrap shadow-md pointer-events-none">
          WhatsApp Desk
        </span>
      </a>
    </aside>
  );
};

