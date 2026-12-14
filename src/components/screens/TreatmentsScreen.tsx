import React, { useState } from 'react';
import { ScreenId } from '../../types';
import {
  CLINIC_PHONE,
  CLINIC_PHONE_DISPLAY,
  TREATMENT_TIERS,
  getWhatsAppUrl,
} from '../../data/treatments';
import { ToothIcon, WhatsAppIcon } from '../icons';
import {
  Clock,
  ShieldCheck,
  CheckCircle2,
  Phone,
  ArrowRight,
  AlertCircle,
  Calendar,
  Sparkles,
  HeartPulse,
} from 'lucide-react';

interface TreatmentsScreenProps {
  onSelectScreen: (screen: ScreenId) => void;
  onOpenBooking: () => void;
}

export const TreatmentsScreen: React.FC<TreatmentsScreenProps> = ({
  onSelectScreen,
  onOpenBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'preventative' | 'cosmetic' | 'restorative' | 'emergency'>('all');

  return (
    <div className="w-full py-10 sm:py-14 bg-slate-50">
      <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Screen Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-50 text-[#006398] text-xs font-bold tracking-wider uppercase border border-sky-200/80">
            <ToothIcon size={16} className="text-[#006398]" />
            <span>Specialized Clinical Procedures</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#002541] tracking-tight">
            Detailed Treatment Disciplines &amp; Protocols
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Every procedure at Eastlea Dental Surgery is performed with biocompatible materials,
            digital shade precision, and strict pain management protocols.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            {[
              { id: 'all', label: 'All Procedures' },
              { id: 'preventative', label: 'Preventative & Hygiene' },
              { id: 'cosmetic', label: 'Cosmetic Composite' },
              { id: 'restorative', label: 'Restorative & Repair' },
              { id: 'emergency', label: 'Urgent Pain Triage' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-[#002541] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Treatment 1: Routine Cleaning & Check-up */}
        {(activeCategory === 'all' || activeCategory === 'preventative') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-sky-50 text-[#006398]">
                    {TREATMENT_TIERS.cleaning.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {TREATMENT_TIERS.cleaning.badge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#002541]">
                  {TREATMENT_TIERS.cleaning.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {TREATMENT_TIERS.cleaning.shortDesc}
                </p>
              </div>

              {/* Technical Specifications (Clean Monoline SVGs - No raw emojis) */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>{TREATMENT_TIERS.cleaning.duration}</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-slate-700">
                  <HeartPulse className="w-3.5 h-3.5 text-slate-500" />
                  <span>{TREATMENT_TIERS.cleaning.comfort}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  Clinical Protocol Includes:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {TREATMENT_TIERS.cleaning.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">Recommended Frequency:</span>
                    <span className="font-semibold text-slate-900">{TREATMENT_TIERS.cleaning.frequency}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">Downtime:</span>
                    <span className="font-semibold text-slate-900">{TREATMENT_TIERS.cleaning.downtime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Location:</span>
                    <span className="font-semibold text-[#006398]">15 Norwich Ave, Eastlea</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={getWhatsAppUrl(TREATMENT_TIERS.cleaning.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors min-w-0"
                  >
                    <WhatsAppIcon size={16} className="text-white shrink-0" />
                    <span className="hidden sm:inline truncate">{TREATMENT_TIERS.cleaning.ctaText}</span>
                    <span className="sm:hidden truncate">Book on WhatsApp</span>
                  </a>
                  <button
                    onClick={onOpenBooking}
                    className="px-3.5 py-2.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Treatment 2: Cosmetic Composite Buildup (Clean Sapphire/Cyan - NO default purple) */}
        {(activeCategory === 'all' || activeCategory === 'cosmetic') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-sky-50 text-[#0284c7]">
                    {TREATMENT_TIERS.cosmetic.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {TREATMENT_TIERS.cosmetic.badge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#002541]">
                  {TREATMENT_TIERS.cosmetic.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {TREATMENT_TIERS.cosmetic.shortDesc}
                </p>
              </div>

              {/* Technical Specifications (Clean Monoline SVGs - No raw emojis) */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>{TREATMENT_TIERS.cosmetic.duration}</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-slate-700">
                  <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                  <span>{TREATMENT_TIERS.cosmetic.comfort}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  Clinical Protocol Includes:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {TREATMENT_TIERS.cosmetic.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">Frequency:</span>
                    <span className="font-semibold text-slate-900">{TREATMENT_TIERS.cosmetic.frequency}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">Downtime:</span>
                    <span className="font-semibold text-slate-900">{TREATMENT_TIERS.cosmetic.downtime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Material:</span>
                    <span className="font-semibold text-[#0284c7]">Nano-hybrid biomimetic resin</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={getWhatsAppUrl(TREATMENT_TIERS.cosmetic.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors min-w-0"
                  >
                    <WhatsAppIcon size={16} className="text-white shrink-0" />
                    <span className="truncate">{TREATMENT_TIERS.cosmetic.ctaText}</span>
                  </a>
                  <button
                    onClick={onOpenBooking}
                    className="px-3.5 py-2.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Treatment 3: Restorative Fillings */}
        {(activeCategory === 'all' || activeCategory === 'restorative') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-sky-50 text-[#006398]">
                    {TREATMENT_TIERS.restorative.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {TREATMENT_TIERS.restorative.badge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#002541]">
                  {TREATMENT_TIERS.restorative.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {TREATMENT_TIERS.restorative.shortDesc}
                </p>
              </div>

              {/* Technical Specifications (Clean Monoline SVGs - No raw emojis) */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>{TREATMENT_TIERS.restorative.duration}</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1.5 text-slate-700">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                  <span>{TREATMENT_TIERS.restorative.comfort}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  Clinical Protocol Includes:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {TREATMENT_TIERS.restorative.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">Indication:</span>
                    <span className="font-semibold text-slate-900">{TREATMENT_TIERS.restorative.frequency}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">Downtime:</span>
                    <span className="font-semibold text-slate-900">{TREATMENT_TIERS.restorative.downtime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Method:</span>
                    <span className="font-semibold text-[#006398]">Enamel-preserving bioclear resin</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={getWhatsAppUrl(TREATMENT_TIERS.restorative.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors min-w-0"
                  >
                    <WhatsAppIcon size={16} className="text-white shrink-0" />
                    <span className="hidden sm:inline truncate">{TREATMENT_TIERS.restorative.ctaText}</span>
                    <span className="sm:hidden truncate">Book on WhatsApp</span>
                  </a>
                  <button
                    onClick={onOpenBooking}
                    className="px-3.5 py-2.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Treatment 4: Urgent Toothache & Emergency Care (NO arbitrary top-stripe line) */}
        {(activeCategory === 'all' || activeCategory === 'emergency') && (
          <div className="bg-white rounded-2xl border border-amber-300/80 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200/80">
                    {TREATMENT_TIERS.emergency.category}
                  </span>
                  <span className="text-xs text-amber-800 font-medium">
                    {TREATMENT_TIERS.emergency.badge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#002541]">
                  {TREATMENT_TIERS.emergency.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {TREATMENT_TIERS.emergency.shortDesc}
                </p>
              </div>

              {/* Technical Specifications (Clean Monoline SVGs - No raw emojis) */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 flex items-center gap-1.5 text-amber-900">
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  <span>{TREATMENT_TIERS.emergency.duration}</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 flex items-center gap-1.5 text-amber-900">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                  <span>{TREATMENT_TIERS.emergency.comfort}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  Immediate Emergency Triage Steps:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {TREATMENT_TIERS.emergency.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-amber-50/60 border border-amber-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between pb-2 border-b border-amber-200">
                    <span className="text-slate-600">Availability:</span>
                    <span className="font-semibold text-amber-950">Same-Day Priority Slots</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-amber-200">
                    <span className="text-slate-600">Primary Desk Line:</span>
                    <span className="font-semibold text-[#002541]">{CLINIC_PHONE_DISPLAY}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Surgery Location:</span>
                    <span className="font-semibold text-[#006398]">15 Norwich Ave, Eastlea</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={getWhatsAppUrl(TREATMENT_TIERS.emergency.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors min-w-0"
                  >
                    <WhatsAppIcon size={16} className="text-white shrink-0" />
                    <span className="hidden sm:inline truncate">{TREATMENT_TIERS.emergency.ctaText}</span>
                    <span className="sm:hidden truncate">Emergency WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${CLINIC_PHONE}`}
                    className="px-3.5 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-xl text-xs font-semibold transition-colors shrink-0"
                  >
                    Call Desk
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Booking Action Card */}
        <div className="rounded-2xl bg-[#002541] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">
              Not sure which treatment fits your symptoms?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Send a photo or question directly to our reception desk on WhatsApp for clinical guidance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-5 py-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-xs hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <WhatsAppIcon size={18} className="text-white" />
              <span>Ask on WhatsApp</span>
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
