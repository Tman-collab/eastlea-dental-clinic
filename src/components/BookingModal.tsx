import React, { useState } from 'react';
import { CLINIC_PHONE, CLINIC_PHONE_DISPLAY, getWhatsAppUrl } from '../data/treatments';
import { WhatsAppIcon } from './icons';
import { Calendar, Phone, AlertCircle, Check, X } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTreatment?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialTreatment = 'Routine Checkup & Cleaning',
}) => {
  const [patientName, setPatientName] = useState('');
  const [selectedService, setSelectedService] = useState(initialTreatment);
  const [preferredTime, setPreferredTime] = useState('Morning (08:30 - 12:00)');
  const [symptoms, setSymptoms] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);

  if (!isOpen) return null;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Eastlea Dental Clinic,
I would like to book a dental appointment:
- Patient Name: ${patientName.trim() || 'Prospective Patient'}
- Treatment: ${selectedService} ${isEmergency ? '(URGENT / SAME-DAY)' : ''}
- Preferred Time: ${preferredTime}
${symptoms.trim() ? `- Notes/Symptoms: ${symptoms.trim()}` : ''}

Please confirm availability at 15 Norwich Ave, Eastlea.`;

    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-dialog-title"
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="bg-[#002541] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B3B60] flex items-center justify-center text-slate-100">
              <Calendar className="w-5 h-5 text-sky-300" />
            </div>
            <div>
              <h3 id="booking-dialog-title" className="text-base font-bold leading-tight text-white">
                Book Dental Appointment
              </h3>
              <p className="text-xs text-slate-300">
                Eastlea Dental Clinic • 15 Norwich Ave
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSendWhatsApp} className="p-5 sm:p-6 space-y-4">
          {/* Emergency Toggle */}
          <button
            type="button"
            onClick={() => setIsEmergency(!isEmergency)}
            className={`w-full p-3 rounded-xl border text-left flex items-center justify-between cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
              isEmergency
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle
                className={`w-5 h-5 shrink-0 ${
                  isEmergency ? 'text-amber-700' : 'text-slate-400'
                }`}
              />
              <div>
                <span className="text-sm font-semibold block leading-tight">
                  Acute Pain / Same-Day Emergency?
                </span>
                <span className="text-xs text-slate-600">
                  Prioritize urgent triage chairside slot
                </span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded flex items-center justify-center border ${
                isEmergency ? 'bg-amber-700 border-amber-700 text-white' : 'border-slate-300'
              }`}
            >
              {isEmergency && <Check className="w-3.5 h-3.5" />}
            </div>
          </button>

          {/* Patient Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-900 uppercase tracking-wide mb-1">
              Your Name (or Family Member)
            </label>
            <input
              type="text"
              placeholder="e.g., Sarah Moyo"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#006398] focus-visible:ring-2 focus-visible:ring-[#006398]/20 text-sm"
            />
          </div>

          {/* Treatment Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-900 uppercase tracking-wide mb-1">
              Treatment Required
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#006398] focus-visible:ring-2 focus-visible:ring-[#006398]/20 text-sm bg-white"
            >
              <option value="Routine Cleaning & Check-up">Routine Cleaning &amp; Check-up</option>
              <option value="Cosmetic Composite Buildups">Cosmetic Composite Buildups</option>
              <option value="Restorative Filling or Tooth Repair">Restorative Filling or Tooth Repair</option>
              <option value="Root Canal Treatment Consultation">Root Canal Treatment Consultation</option>
              <option value="Urgent Toothache Relief">Urgent Toothache Relief</option>
              <option value="Children / Pediatric Dental Visit">Children / Pediatric Dental Visit</option>
              <option value="General Consultation & Examination">General Consultation &amp; Examination</option>
            </select>
          </div>

          {/* Preferred Time */}
          <div>
            <label className="block text-xs font-semibold text-slate-900 uppercase tracking-wide mb-1">
              Preferred Timing
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                'Morning (08:30 - 12:00)',
                'Afternoon (13:00 - 17:00)',
                'Saturday Morning',
                'Earliest Available',
              ].map((timeOption) => (
                <button
                  type="button"
                  key={timeOption}
                  onClick={() => setPreferredTime(timeOption)}
                  className={`p-2 rounded-lg border text-left font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398] ${
                    preferredTime === timeOption
                      ? 'bg-sky-50 border-[#006398] text-[#006398] font-bold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {timeOption}
                </button>
              ))}
            </div>
          </div>

          {/* Symptoms or Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-900 uppercase tracking-wide mb-1">
              Optional Symptoms / Notes
            </label>
            <textarea
              rows={2}
              placeholder="e.g., Sensitive to cold on lower molar, anxious about needles..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 focus-visible:outline-none focus-visible:border-[#006398] focus-visible:ring-2 focus-visible:ring-[#006398]/20 text-sm"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              className="flex-1 min-h-[48px] bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-xs hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <WhatsAppIcon size={18} className="text-white" />
              <span>Open WhatsApp &amp; Confirm</span>
            </button>
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="px-4 min-h-[48px] bg-slate-100 hover:bg-slate-200 text-[#006398] rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398]"
            >
              <Phone className="w-4 h-4" />
              <span>Call Reception</span>
            </a>
          </div>

          <p className="text-[11px] text-center text-slate-500">
            Direct connection with reception team at 15 Norwich Ave, Eastlea, Harare.
          </p>
        </form>
      </div>
    </div>
  );
};
