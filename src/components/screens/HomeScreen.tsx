import React from 'react';
import { ScreenId } from '../../types';
import {
  CLINIC_PHONE,
  CLINIC_PHONE_DISPLAY,
  CLINIC_ADDRESS,
  getWhatsAppUrl,
} from '../../data/treatments';
import { ToothIcon, AutoclaveIcon, HandSignalIcon, WhatsAppIcon } from '../icons';
import {
  ShieldCheck,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  Sparkles,
  HeartPulse,
  AlertCircle,
  CheckCircle2,
  Calendar,
  ExternalLink,
} from 'lucide-react';

interface HomeScreenProps {
  onSelectScreen: (screen: ScreenId) => void;
  onOpenBooking: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectScreen,
  onOpenBooking,
}) => {
  return (
    <div className="w-full bg-slate-50">
      {/* 1. Hero Section */}
      <section className="relative w-full py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Hero Content (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Clinical Verification Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-50 border border-sky-200/70 text-xs font-semibold text-[#006398]">
                <ShieldCheck className="w-4 h-4 text-[#006398]" />
                <span>Harare Dental Surgery • Registered MDPCZ Practice</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#002541] tracking-tight leading-[1.15]">
                Modern, Gentle Dental Care in the Heart of{' '}
                <span className="text-[#006398]">Eastlea, Harare</span>
              </h1>

              {/* Patient-Centric Subtext */}
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
                From precision composite buildups and routine hygiene to same-day urgent pain triage.
                Experience compassionate, low-stress dentistry located conveniently at 15 Norwich Avenue.
              </p>

              {/* Direct Booking & Phone Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={getWhatsAppUrl('Hi Eastlea Dental Clinic, I would like to book a dental appointment')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2.5 shadow-xs hover:-translate-y-0.5 active:translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <WhatsAppIcon size={20} className="text-white" />
                  <span>Book Appointment on WhatsApp</span>
                </a>

                <button
                  onClick={onOpenBooking}
                  className="px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-[#002541] font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398]"
                >
                  <Calendar className="w-4 h-4 text-[#006398]" />
                  <span>Interactive Booking</span>
                </button>

                <a
                  href={`tel:${CLINIC_PHONE}`}
                  className="px-4 py-3.5 text-slate-700 hover:text-[#002541] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#006398]" />
                  <span>{CLINIC_PHONE_DISPLAY}</span>
                </a>
              </div>

              {/* Key Practice Indicators */}
              <div className="pt-4 border-t border-slate-200/80 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-[#002541]">
                    4.5 / 5.0
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    Verified Google Reviews
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-[#002541]">
                    Same-Day
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    Emergency Pain Triage
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-[#002541]">
                    15 Norwich
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    Secure On-Site Parking
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Clinical Surgery Card (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#002541] text-white flex items-center justify-center shadow-xs">
                      <ToothIcon size={24} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-[#002541] leading-tight">
                        Eastlea Dental Surgery
                      </h2>
                      <p className="text-xs text-slate-600">
                        Primary Harare Facility
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5" />
                    Active Triage Desk
                  </span>
                </div>

                {/* Practical Clinical Information List */}
                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3 text-slate-700">
                    <MapPin className="w-4 h-4 text-[#006398] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Surgery Address:</span>
                      <span>{CLINIC_ADDRESS} (Near Samora Machel Ave)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-slate-700">
                    <Clock className="w-4 h-4 text-[#006398] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Clinical Hours:</span>
                      <span>Mon–Fri: 08:30 – 17:00 • Sat: 09:00 – 13:00</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-slate-700">
                    <ShieldCheck className="w-4 h-4 text-[#006398] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Clinical Standards:</span>
                      <span>Class-B Vacuum Autoclave • Single-use Disposables</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Direct Route CTA */}
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={() => onSelectScreen('contact')}
                    className="flex-1 py-2.5 px-3 bg-white hover:bg-slate-100 border border-slate-200 text-[#002541] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>View Surgery Map &amp; Directions</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#006398]" />
                  </button>
                  <button
                    onClick={() => onSelectScreen('trust')}
                    className="py-2.5 px-3 bg-white hover:bg-slate-100 border border-slate-200 text-[#006398] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    MDPCZ Credentials
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Patient Comfort & Clinical Pillars */}
      <section className="w-full py-12 lg:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold text-[#006398] uppercase tracking-wider block">
              Patient Care Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002541] tracking-tight">
              Designed for Anxious Patients &amp; Busy Families
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We remove the tension from dental appointments with transparent explanations,
              proven pain management protocols, and clear pricing before any procedure starts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#006398] flex items-center justify-center">
                <HandSignalIcon size={22} className="text-[#006398]" />
              </div>
              <h3 className="text-base font-bold text-[#002541]">
                Patient-Led Pacing
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                You control the chair. Simple hand signals pause the procedure instantly whenever you need a breather, rinse, or question.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#006398] flex items-center justify-center">
                <AutoclaveIcon size={22} className="text-[#006398]" />
              </div>
              <h3 className="text-base font-bold text-[#002541]">
                Class-B Vacuum Autoclave
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Hospital-grade physical sterilization for all instruments. Every pouch is sealed, dated, and opened directly in front of you.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#006398] flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-[#006398]" />
              </div>
              <h3 className="text-base font-bold text-[#002541]">
                Pre-Procedure Price Quotation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Zero surprise bills. You receive an itemized, clear quotation and clinical options breakdown before chairside treatment begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Clinical Treatments Matrix (Asymmetric, Action-Oriented) */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold text-[#006398] uppercase tracking-wider block">
                Clinical Care Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002541] tracking-tight">
                Comprehensive Dental Services in Eastlea
              </h2>
              <p className="text-sm text-slate-600">
                Choose a clinical discipline below to inspect procedure scopes, typical chairside durations, and aftercare expectations.
              </p>
            </div>

            <button
              onClick={() => onSelectScreen('treatments')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-[#006398] hover:text-[#002541] rounded-xl text-xs font-bold transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Explore All Procedures</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Hygiene */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-sky-50 text-[#006398] rounded-md">
                    Preventative
                  </span>
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    ~30–45 mins
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#002541]">
                  Routine Cleaning &amp; Check-up
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Gentle ultrasonic scaling, airflow polishing for stubborn tea/coffee stains, and full soft-tissue screening.
                </p>
                <ul className="space-y-1.5 pt-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Calculus scaling &amp; enamel polish</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>No needle or injection required</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectScreen('roadmap')}
                  className="text-xs font-semibold text-[#006398] hover:text-[#002541] transition-colors cursor-pointer"
                >
                  Review Hygiene Scope →
                </button>
                <button
                  onClick={onOpenBooking}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-[#002541] rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  Book Slot
                </button>
              </div>
            </div>

            {/* Card 2: Composite Buildup (Clean Medical Sapphire - NO purple) */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-sky-50 text-[#0284c7] rounded-md">
                    Cosmetic Dentistry
                  </span>
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    ~45–75 mins
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#002541]">
                  Cosmetic Composite Buildup
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Single-visit chairside smile restoration for chipped, uneven, or discolored teeth using layered nano-hybrid resin.
                </p>
                <ul className="space-y-1.5 pt-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Conservative, tooth-preserving bonding</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Multi-stage high-gloss enamel polish</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectScreen('treatments')}
                  className="text-xs font-semibold text-[#0284c7] hover:text-[#002541] transition-colors cursor-pointer"
                >
                  Inspect Buildup Cases →
                </button>
                <button
                  onClick={onOpenBooking}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-[#002541] rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  Consultation
                </button>
              </div>
            </div>

            {/* Card 3: Urgent Care & Restoration */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200/60 rounded-md">
                    Priority Same-Day
                  </span>
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    Immediate
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#002541]">
                  Urgent Toothache &amp; Trauma
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Fast diagnostic assessment, root pain relief, restorative fillings, and emergency triage for acute oral discomfort.
                </p>
                <ul className="space-y-1.5 pt-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Rapid local anesthesia for instant relief</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Emergency slots held daily in Eastlea</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <a
                  href={`tel:${CLINIC_PHONE}`}
                  className="text-xs font-semibold text-amber-800 hover:text-amber-950 transition-colors"
                >
                  Call Urgent Desk: {CLINIC_PHONE_DISPLAY}
                </a>
                <a
                  href={getWhatsAppUrl('EMERGENCY: Urgent dental pain triage needed')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-lg text-xs font-bold transition-colors shadow-xs"
                >
                  WhatsApp Triage
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Verified Patient Feedback Banner */}
      <section className="w-full py-12 bg-white border-b border-slate-200">
        <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-50 p-6 sm:p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                <span>Google Maps Verified Reviews (Rating 4.5/5.0)</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#002541]">
                “A heartfelt thank you for my composite buildups... the procedure went better than I expected.”
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Verified Harare Patient • Routine &amp; Cosmetic Procedure
              </p>
            </div>

            <button
              onClick={() => onSelectScreen('reviews')}
              className="px-5 py-3 bg-[#002541] hover:bg-[#0b3b60] text-white rounded-xl text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer"
            >
              Read Verified Patient Reviews
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
