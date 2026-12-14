import React from 'react';
import { ScreenId } from '../types';
import {
  CLINIC_PHONE,
  CLINIC_PHONE_DISPLAY,
  CLINIC_ADDRESS,
  GOOGLE_MAPS_URL,
  getWhatsAppUrl,
} from '../data/treatments';
import { ToothIcon, WhatsAppIcon } from './icons';
import { MapPin, Phone, Star, Clock, ArrowRight } from 'lucide-react';

interface FooterProps {
  onSelectScreen: (screen: ScreenId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectScreen }) => {
  return (
    <footer className="w-full bg-slate-100 text-[#0b1c30] mt-16 border-t border-slate-200">
      <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand & Mission */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#002541] text-white flex items-center justify-center shadow-xs">
                <ToothIcon size={20} className="text-white" />
              </div>
              <span className="text-base font-bold text-[#002541] tracking-tight">
                Eastlea Dental Clinic
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Providing compassionate, gentle, and modern oral healthcare in Harare. Specializing in
              pain-free dentistry, restorative procedures, and pediatric consultations in our Eastlea surgery.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-md text-xs font-semibold">
                <Star className="w-3.5 h-3.5 mr-1 fill-amber-500 text-amber-500" />
                4.5 Google Rating (Verified Harare Reviews)
              </span>
            </div>
          </div>

          {/* Surgery Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#002541] uppercase tracking-wider">
              Surgery Location
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#006398] shrink-0 mt-0.5" />
              <span>{CLINIC_ADDRESS}</span>
            </p>
            <div className="pt-1">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006398] hover:text-[#002541] transition-colors"
              >
                <span>Get Driving Directions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Clinic Operating Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#002541] uppercase tracking-wider">
              Clinic Operating Hours
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li>
                <span className="font-semibold text-[#002541]">Monday – Friday:</span> 08:30 – 17:00
              </li>
              <li>
                <span className="font-semibold text-[#002541]">Saturday:</span> 09:00 – 13:00
              </li>
              <li>
                <span className="font-semibold text-[#002541]">Sunday &amp; Public Holidays:</span> Emergency On-Call
              </li>
              <li className="pt-1 text-xs text-amber-800 font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Emergency Triages Available Daily</span>
              </li>
            </ul>
          </div>

          {/* Direct Inquiries */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#002541] uppercase tracking-wider">
              Direct Inquiries
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Have a sudden toothache or need an urgent consultation? Contact our team directly:
            </p>
            <div className="space-y-2">
              <a
                href={`tel:${CLINIC_PHONE}`}
                className="flex items-center gap-2 text-sm text-[#006398] hover:text-[#002541] font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{CLINIC_PHONE_DISPLAY}</span>
              </a>
              <a
                href={getWhatsAppUrl('Hi Eastlea Dental Clinic, I would like to book a dental appointment')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#16a34a] font-semibold hover:underline"
              >
                <WhatsAppIcon size={16} className="text-[#16a34a]" />
                <span>Direct WhatsApp Triage</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© 2025 Eastlea Dental Clinic. Registered with MDPCZ. 15 Norwich Ave, Eastlea, Harare.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-semibold">
            <button
              onClick={() => onSelectScreen('treatments')}
              className="text-slate-600 hover:text-[#002541] transition-colors cursor-pointer"
            >
              Treatments
            </button>
            <button
              onClick={() => onSelectScreen('reviews')}
              className="text-slate-600 hover:text-[#002541] transition-colors cursor-pointer"
            >
              Patient Testimonials
            </button>
            <button
              onClick={() => onSelectScreen('roadmap')}
              className="text-slate-600 hover:text-[#002541] transition-colors cursor-pointer"
            >
              Scope Roadmap
            </button>
            <button
              onClick={() => onSelectScreen('contact')}
              className="text-slate-600 hover:text-[#002541] transition-colors cursor-pointer"
            >
              Emergency Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
