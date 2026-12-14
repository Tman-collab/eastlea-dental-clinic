import React from 'react';
import { ScreenId } from '../../types';
import {
  CLINIC_PHONE,
  CLINIC_PHONE_DISPLAY,
  getWhatsAppUrl,
} from '../../data/treatments';
import { ToothIcon, AutoclaveIcon, HandSignalIcon, WhatsAppIcon } from '../icons';
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  FileCheck,
  Phone,
  ArrowRight,
  Sparkles,
  Lock,
  Clock,
  MapPin,
  Star,
} from 'lucide-react';

interface TrustScreenProps {
  onSelectScreen: (screen: ScreenId) => void;
  onOpenBooking: () => void;
}

export const TrustScreen: React.FC<TrustScreenProps> = ({
  onSelectScreen,
  onOpenBooking,
}) => {
  return (
    <div className="w-full py-10 sm:py-14 bg-slate-50">
      <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Screen Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-50 text-[#006398] text-xs font-bold tracking-wider uppercase border border-sky-200/80">
            <ShieldCheck className="w-4 h-4 text-[#006398]" />
            <span>Clinical Verification &amp; Practice Standards</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#002541] tracking-tight">
            Trust Built on Clinical Rigor &amp; Patient Dignity
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Every instrument, protocol, and consultation at Eastlea Dental Clinic adheres to strict
            statutory medical standards set by the Medical and Dental Practitioners Council of Zimbabwe (MDPCZ).
          </p>
        </div>

        {/* 4 Key Practice Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#006398] flex items-center justify-center">
              <AutoclaveIcon size={22} className="text-[#006398]" />
            </div>
            <h3 className="text-base font-bold text-[#002541]">
              Class-B Autoclave Protocol
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Medical-grade vacuum autoclave cycle testing for every batch. Sterile pouches are opened exclusively at chairside.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#006398] flex items-center justify-center">
              <HandSignalIcon size={22} className="text-[#006398]" />
            </div>
            <h3 className="text-base font-bold text-[#002541]">
              Patient-Led Pain Pacing
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              You stay in control throughout. Simple hand cues pause the procedure instantly whenever you need a moment.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#006398] flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-[#006398]" />
            </div>
            <h3 className="text-base font-bold text-[#002541]">
              No Hidden Charges
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Itemized, transparent cost breakdown given before treatment begins. We explain every recommended step clearly.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#006398] flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#006398]" />
            </div>
            <h3 className="text-base font-bold text-[#002541]">
              Emergency Triage Access
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Dedicated emergency slots reserved daily for acute throbbing pain, facial swelling, or dental trauma in Harare.
            </p>
          </div>
        </div>

        {/* Doctor & Clinical Qualifications Spotlight (Replaced Indigo/Purple with Clean Medical Sapphire) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-5">
            <div>
              <span className="text-xs font-bold text-[#006398] uppercase tracking-wider block">
                Statutory Licensure
              </span>
              <h2 className="text-xl font-bold text-[#002541]">
                MDPCZ Certified Practice Standards
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-md text-xs font-semibold self-start sm:self-auto">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Registered Dental Practice</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block">
                Regulatory Body
              </span>
              <h3 className="text-base font-bold text-[#002541]">
                MDPCZ Registered
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fully accredited dental surgery adhering to continuous clinical professional development (CPD) and ethics guidelines.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block">
                Clinical Focus
              </span>
              <h3 className="text-base font-bold text-[#002541]">
                Conservative Restorative Care
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We prioritize preserving your natural tooth enamel using modern adhesive bonding over aggressive destructive crowns.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block">
                Emergency Responsiveness
              </span>
              <h3 className="text-base font-bold text-[#002541]">
                On-Call Urgent Pain Desk
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Direct telephonic and WhatsApp escalation during business hours and weekend emergency coverage for acute discomfort.
              </p>
            </div>
          </div>
        </div>

        {/* Patient Reviews Proof Snippet */}
        <div className="bg-slate-100 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>4.5 Google Review Average</span>
            </div>
            <h3 className="text-lg font-bold text-[#002541]">
              “Gentle and attentive dental care in a clean, welcoming environment.”
            </h3>
            <p className="text-xs text-slate-600">
              Read all verified patient reviews from the Eastlea and Harare community.
            </p>
          </div>

          <button
            onClick={() => onSelectScreen('reviews')}
            className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-[#002541] rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            Inspect Patient Testimonials →
          </button>
        </div>

        {/* Direct Appointment CTA */}
        <div className="rounded-2xl bg-[#002541] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">
              Experience Low-Stress Dental Care in Eastlea
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Book your initial exam or consult directly on WhatsApp with our clinical desk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-5 py-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-xs hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <WhatsAppIcon size={18} className="text-white" />
              <span>Book Appointment</span>
            </button>
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{CLINIC_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
