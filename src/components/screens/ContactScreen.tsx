import React, { useState } from 'react';
import { ScreenId } from '../../types';
import {
  CLINIC_PHONE,
  CLINIC_PHONE_DISPLAY,
  CLINIC_ADDRESS,
  GOOGLE_MAPS_URL,
  getWhatsAppUrl,
} from '../../data/treatments';
import { SUBURBS_LIST } from '../../data/reviews';
import { ToothIcon, WhatsAppIcon, AutoclaveIcon } from '../icons';
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
  DoorOpen,
  Accessibility,
} from 'lucide-react';

interface ContactScreenProps {
  onSelectScreen: (screen: ScreenId) => void;
  onOpenBooking: () => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({
  onOpenBooking,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(CLINIC_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full py-10 sm:py-14 bg-slate-50">
      <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-50 text-[#006398] text-xs font-bold tracking-wider uppercase border border-sky-200/80">
            <MapPin className="w-3.5 h-3.5 text-[#006398]" />
            <span>Harare Surgery &amp; Contact Directory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#002541] tracking-tight">
            Visit Our Surgery at 15 Norwich Avenue, Eastlea
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Located just off Samora Machel Avenue with direct arterial access from Highlands,
            Newlands, and the Harare CBD. Secure on-site parking and ground-floor accessibility.
          </p>

          {/* Live Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Open Clinical Hours • Direct Triage Desk Active</span>
          </div>
        </div>

        {/* Acute Pain Emergency Alert Banner */}
        <div className="rounded-2xl bg-amber-50 border border-amber-300 p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex items-start gap-3.5 text-center md:text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 mx-auto md:mx-0">
              <AlertCircle className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <h3 className="text-base font-bold text-amber-950">
                Acute Dental Pain or Trauma?
              </h3>
              <p className="text-xs sm:text-sm text-amber-900 mt-0.5">
                If you have severe throbbing pain, facial swelling, or broken teeth, contact our urgent desk immediately:
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="px-4 py-2.5 bg-amber-800 hover:bg-amber-900 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Urgent Desk: {CLINIC_PHONE_DISPLAY}</span>
            </a>
            <a
              href={getWhatsAppUrl('EMERGENCY: Urgent tooth pain / trauma triage needed')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-xs"
            >
              <WhatsAppIcon size={16} className="text-white" />
              <span>Emergency Chat</span>
            </a>
          </div>
        </div>

        {/* Main Facility & Stylized Interactive Map Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {/* Header Bar */}
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50">
            <div>
              <span className="text-xs font-bold text-[#006398] uppercase tracking-wider block">
                Primary Facility
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#002541]">
                Eastlea Dental Clinic — Harare Surgery
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                15 Norwich Avenue, Eastlea, Harare, Zimbabwe (Directly off Samora Machel Ave)
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyAddress}
                className="px-3 py-1.5 bg-white border border-slate-300 text-[#002541] rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Address'}</span>
              </button>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-[#006398] text-white rounded-lg text-xs font-bold hover:bg-[#0b3b60] transition-colors flex items-center gap-1.5 shadow-2xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Stylized Vector Map of Eastlea & Samora Machel Corridor */}
          <div className="relative w-full h-80 sm:h-96 bg-[#f1f5f9] overflow-hidden select-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 900 450"
              preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="900" height="450" fill="#eef2f6" />

              <rect x="40" y="30" width="380" height="150" rx="16" fill="#e2e8f0" opacity="0.6" />
              <rect x="480" y="40" width="380" height="140" rx="16" fill="#e2e8f0" opacity="0.6" />
              <rect x="60" y="240" width="340" height="170" rx="16" fill="#e2e8f0" opacity="0.6" />
              <rect x="460" y="250" width="400" height="160" rx="16" fill="#e2e8f0" opacity="0.6" />

              <rect x="520" y="280" width="160" height="100" rx="12" fill="#dcfce7" opacity="0.8" />
              <text x="600" y="335" fill="#166534" fontSize="11" fontWeight="600" textAnchor="middle">
                Eastlea Green Zone
              </text>

              <line x1="80" y1="0" x2="80" y2="450" stroke="#cbd5e1" strokeWidth="6" />
              <line x1="220" y1="0" x2="220" y2="450" stroke="#cbd5e1" strokeWidth="8" />
              <line x1="360" y1="0" x2="360" y2="450" stroke="#cbd5e1" strokeWidth="7" />
              <line x1="720" y1="0" x2="720" y2="450" stroke="#cbd5e1" strokeWidth="8" />
              <line x1="0" y1="80" x2="900" y2="80" stroke="#cbd5e1" strokeWidth="8" />
              <line x1="0" y1="380" x2="900" y2="380" stroke="#cbd5e1" strokeWidth="10" />

              {/* Samora Machel Avenue */}
              <path d="M 0,195 L 900,195" stroke="#94a3b8" strokeWidth="24" strokeLinecap="round" />
              <path d="M 0,195 L 900,195" stroke="#ffffff" strokeWidth="18" strokeLinecap="round" />
              <path d="M 0,195 L 900,195" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="16, 12" />

              {/* Glenara Avenue */}
              <path d="M 220,0 L 220,450" stroke="#ffffff" strokeWidth="14" />
              <text x="210" y="40" fill="#475569" fontSize="11" fontWeight="bold" transform="rotate(-90 210 40)">
                Glenara Avenue (To Highlands)
              </text>

              {/* Norwich Avenue */}
              <path d="M 520,195 L 520,450" stroke="#64748b" strokeWidth="16" />
              <path d="M 520,195 L 520,450" stroke="#ffffff" strokeWidth="12" />
              <text x="535" y="270" fill="#1e293b" fontSize="12" fontWeight="bold">
                Norwich Avenue
              </text>

              {/* Street Sign Tags */}
              <rect x="40" y="180" width="220" height="30" rx="6" fill="#002541" />
              <text x="150" y="200" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">
                Samora Machel Ave (A5 / A2)
              </text>

              <rect x="680" y="180" width="180" height="30" rx="6" fill="#002541" />
              <text x="770" y="200" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">
                To Mutare / Msasa
              </text>

              {/* Robert Mugabe Road */}
              <text x="120" y="395" fill="#475569" fontSize="11" fontWeight="bold">
                Robert Mugabe Road (To CBD)
              </text>

              <text x="640" y="110" fill="#94a3b8" fontSize="22" fontWeight="800" letterSpacing="4" opacity="0.4">
                EASTLEA
              </text>

              {/* 15 Norwich Ave Marker */}
              <circle cx="520" cy="290" r="28" fill="#006398" opacity="0.18" />
              <rect x="540" y="280" width="80" height="60" rx="8" fill="#ffffff" stroke="#006398" strokeWidth="2" />
              <text x="580" y="305" fill="#002541" fontSize="10" fontWeight="bold" textAnchor="middle">
                No. 15
              </text>
              <text x="580" y="322" fill="#006398" fontSize="9" fontWeight="600" textAnchor="middle">
                Surgery
              </text>

              <g transform="translate(520, 290)">
                <circle cx="0" cy="0" r="14" fill="#006398" />
                <circle cx="0" cy="0" r="6" fill="#ffffff" />
              </g>
            </svg>

            {/* Floating on-map info */}
            <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md rounded-xl p-3.5 border border-slate-300 shadow-md max-w-xs space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-[#002541]">
                  Eastlea Dental Clinic
                </span>
              </div>
              <p className="text-xs text-slate-600">
                15 Norwich Ave, Eastlea, Harare
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] font-semibold text-[#006398]">
                <span>Secure On-Site Parking</span>
                <span>•</span>
                <span>Ground-Floor Access</span>
              </div>
            </div>

            {/* Bottom-right interactive maps launcher */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 z-10 px-3.5 py-2 bg-[#002541] hover:bg-[#0B3B60] text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-emerald-400" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        {/* Direct Contact Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Channel 1: Telephone */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#006398] flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[#006398] uppercase tracking-wider block">
                Direct Surgery Telephone
              </span>
              <h4 className="text-xl font-extrabold text-[#002541]">
                {CLINIC_PHONE_DISPLAY}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct desk line during clinical hours. Call for immediate inquiries, driving directions, or appointment scheduling.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={`tel:${CLINIC_PHONE}`}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-[#006398] font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {CLINIC_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Channel 2: WhatsApp Desk */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <WhatsAppIcon size={24} className="text-emerald-600" />
              </div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                Primary WhatsApp Desk
              </span>
              <h4 className="text-xl font-extrabold text-[#002541]">
                Fastest Response Channel
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Send tooth photos, clarify procedural questions, or book appointments in seconds directly with our reception team.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl('Hi Eastlea Dental Clinic, I would like to make an inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <WhatsAppIcon size={18} className="text-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Operating Hours Timetable */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold text-[#006398] uppercase tracking-wider block">
                Timetable
              </span>
              <h3 className="text-lg font-bold text-[#002541]">
                Clinic Operating Hours &amp; Triage Schedule
              </h3>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-md bg-sky-50 text-[#006398] self-start sm:self-auto">
              15 Norwich Ave, Eastlea
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Monday – Friday
              </span>
              <span className="text-lg font-extrabold text-[#002541] block">
                08:30 – 17:00
              </span>
              <p className="text-xs text-slate-600">
                Full clinical consultations, cleanings, and restorative treatments.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Saturday
              </span>
              <span className="text-lg font-extrabold text-[#002541] block">
                09:00 – 13:00
              </span>
              <p className="text-xs text-slate-600">
                Morning checkups, routine hygiene, and scheduled cosmetic procedures.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
                Sunday &amp; Public Holidays
              </span>
              <span className="text-lg font-extrabold text-amber-950 block">
                Emergency On-Call
              </span>
              <p className="text-xs text-amber-900">
                Urgent pain triage available via WhatsApp and emergency telephone line.
              </p>
            </div>
          </div>
        </div>

        {/* Harare Coverage Network (Replaced emoji with clean Monoline SVG & removed scale jitter) */}
        <div className="bg-sky-50/70 rounded-2xl p-6 sm:p-8 border border-sky-100 space-y-4">
          <div>
            <h3 className="text-base font-bold text-[#002541]">
              Harare Community Coverage Network
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Patients travel from surrounding Harare suburbs for gentle, patient-first care and easy access off Samora Machel Ave:
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SUBURBS_LIST.map((suburb) => (
              <span
                key={suburb.name}
                className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold cursor-default transition-colors ${
                  suburb.isHome
                    ? 'bg-[#002541] text-white shadow-xs'
                    : 'bg-white text-[#006398] border border-slate-200'
                }`}
              >
                {suburb.isHome && <MapPin className="w-3.5 h-3.5 mr-1 text-sky-300" />}
                {suburb.name}
              </span>
            ))}
          </div>
        </div>

        {/* Clinical Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-[#002541]">
              <Accessibility className="w-5 h-5 text-[#006398]" />
              <h4 className="text-sm font-bold">Step-Free Accessibility</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Ground-floor entrance designed for elderly patients, strollers, and easy wheelchair access.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-[#002541]">
              <DoorOpen className="w-5 h-5 text-[#006398]" />
              <h4 className="text-sm font-bold">Private Operatories</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Quiet, confidential rooms with soothing lighting and modern, low-noise dental units.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-[#002541]">
              <AutoclaveIcon size={20} className="text-[#006398]" />
              <h4 className="text-sm font-bold">Class-B Vacuum Autoclave</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hospital-grade steam sterilization with verifiable chemical indicator strips for every patient.
            </p>
          </div>
        </div>

        {/* Bottom Booking Action Banner */}
        <div className="rounded-2xl bg-[#002541] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">
              Ready to schedule your visit at 15 Norwich Ave?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Send us a message on WhatsApp or call our desk to pick a time that suits your schedule.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-5 py-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <WhatsAppIcon size={18} className="text-white" />
              <span>Book on WhatsApp</span>
            </button>
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors"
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
