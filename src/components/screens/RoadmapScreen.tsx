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
  Sparkles,
  HeartPulse,
  AlertCircle,
  FileCheck,
} from 'lucide-react';

interface RoadmapScreenProps {
  onSelectScreen: (screen: ScreenId) => void;
  onOpenBooking: (treatmentName?: string) => void;
}

export const RoadmapScreen: React.FC<RoadmapScreenProps> = ({
  onOpenBooking,
}) => {
  const [selectedKey, setSelectedKey] = useState<string>('cleaning');
  const selectedTier = TREATMENT_TIERS[selectedKey] || TREATMENT_TIERS.cleaning;

  return (
    <div className="w-full py-10 sm:py-14 bg-slate-50">
      <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Screen Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-50 text-[#006398] text-xs font-bold tracking-wider uppercase border border-sky-200/80">
            <FileCheck className="w-4 h-4 text-[#006398]" />
            <span>Interactive Procedure Scope &amp; Roadmap</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#002541] tracking-tight">
            Clear Step-by-Step Clinical Roadmaps
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Understand exactly what happens in the dental chair before your appointment.
            Inspect our clinical protocols, chair times, comfort steps, and post-treatment guidance.
          </p>
        </div>

        {/* Procedure Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(TREATMENT_TIERS).map(([key, tier]) => {
            const isSelected = selectedKey === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                className={`p-4 rounded-xl text-left transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#002541] text-white border-[#002541] shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <span className={`text-[11px] font-bold uppercase tracking-wider block ${
                  isSelected ? 'text-sky-300' : 'text-[#006398]'
                }`}>
                  {tier.category}
                </span>
                <span className="text-sm font-bold block mt-1 leading-snug">
                  {tier.title}
                </span>
                <span className={`text-xs block mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {tier.duration}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Procedure Detailed Scope Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#006398] uppercase tracking-wider block">
                {selectedTier.category} Protocol
              </span>
              <h2 className="text-2xl font-bold text-[#002541]">
                {selectedTier.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {selectedTier.shortDesc}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <button
                onClick={() => onOpenBooking(selectedTier.title)}
                className="px-4 py-2 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <WhatsAppIcon size={16} className="text-white" />
                <span>Reserve Chair Slot</span>
              </button>
            </div>
          </div>

          {/* Procedure Step-by-Step Sequence */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Sequential Clinical Steps:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {selectedTier.items.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex items-start gap-3 text-xs sm:text-sm text-slate-800"
                >
                  <div className="w-6 h-6 rounded-full bg-[#002541] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Specification Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-medium text-slate-500 block">Chairside Duration</span>
              <span className="text-sm font-bold text-[#002541] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#006398]" />
                {selectedTier.duration}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-medium text-slate-500 block">Pain Control &amp; Numbing</span>
              <span className="text-sm font-bold text-[#002541] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {selectedTier.comfort}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-medium text-slate-500 block">Frequency / Visits</span>
              <span className="text-sm font-bold text-[#002541] flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-[#006398]" />
                {selectedTier.frequency}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-medium text-slate-500 block">Downtime &amp; Diet</span>
              <span className="text-sm font-bold text-[#002541] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#006398]" />
                {selectedTier.downtime}
              </span>
            </div>
          </div>
        </div>

        {/* Direct Action Card */}
        <div className="rounded-2xl bg-[#002541] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">
              Ready to schedule: {selectedTier.title}?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our clinical receptionist at 15 Norwich Ave will confirm availability within minutes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={getWhatsAppUrl(selectedTier.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all shadow-xs hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <WhatsAppIcon size={18} className="text-white" />
              <span>Book via WhatsApp</span>
            </a>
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
