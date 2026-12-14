import React from 'react';
import { ScreenId } from '../../types';
import { REVIEWS_DATA } from '../../data/reviews';
import { CLINIC_PHONE, CLINIC_PHONE_DISPLAY, getWhatsAppUrl } from '../../data/treatments';
import { ToothIcon, WhatsAppIcon, AutoclaveIcon, HandSignalIcon } from '../icons';
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  Phone,
  ArrowRight,
  Heart,
  Eye,
  MapPin,
  Calendar,
} from 'lucide-react';

interface ReviewsScreenProps {
  onSelectScreen: (screen: ScreenId) => void;
  onOpenBooking: () => void;
}

export const ReviewsScreen: React.FC<ReviewsScreenProps> = ({
  onSelectScreen,
  onOpenBooking,
}) => {
  return (
    <div className="w-full py-10 sm:py-14 bg-slate-50">
      <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-50 text-[#006398] text-xs font-bold tracking-wider uppercase border border-sky-200/80">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Google Reviews • 4.5 Rated Clinic</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#002541] tracking-tight">
            Real Experiences from Harare Patients
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Transparent feedback from patients who visited our 15 Norwich Ave surgery in Eastlea
            for composite buildups, gentle routine cleanings, and emergency care.
          </p>
        </div>

        {/* Rating Summary Metric Bar */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="space-y-1">
              <span className="text-3xl font-extrabold text-[#002541]">4.5 / 5.0</span>
              <div className="flex items-center justify-center gap-1 text-amber-500">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
                <Star className="w-4 h-4 fill-amber-500/40 text-amber-500" />
              </div>
              <p className="text-xs font-medium text-slate-500">Overall Patient Satisfaction</p>
            </div>

            <div className="pt-4 md:pt-0 space-y-1">
              <span className="text-2xl font-bold text-[#002541] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                Verified Reviews
              </span>
              <p className="text-xs text-emerald-700 font-semibold">Google Maps Feedback</p>
              <p className="text-xs text-slate-500">Documented Clinical Visits</p>
            </div>

            <div className="pt-4 md:pt-0 space-y-1">
              <span className="text-lg font-bold text-[#002541] block">Eastlea Surgery</span>
              <p className="text-xs font-semibold text-[#006398]">15 Norwich Ave, Harare</p>
              <p className="text-xs text-slate-500">Convenient Access off Samora Machel</p>
            </div>
          </div>
        </div>

        {/* Verified Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_DATA.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-xs hover:border-[#006398]/50 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-sky-50 text-[#006398] text-xs font-bold">
                    {review.tag}
                  </span>
                  <div className="flex items-center text-amber-500">
                    {[...Array(Math.floor(review.stars))].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                    {review.stars % 1 !== 0 && (
                      <Star className="w-3.5 h-3.5 fill-amber-500/40 text-amber-500" />
                    )}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-800 italic leading-relaxed">
                  {review.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full bg-[#002541] text-white font-bold flex items-center justify-center text-xs shrink-0">
                  {review.initials}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#002541] leading-tight">
                    {review.author}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {review.source}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clinical Standards & Anxiety-Relief Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-[#002541]">
              <Heart className="w-5 h-5 text-[#006398]" />
              <h4 className="text-sm font-bold">Gentle Anesthetic Protocols</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pre-numbing topical gels and slow, buffered local delivery ensure minimal discomfort during restoration.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-[#002541]">
              <AutoclaveIcon size={20} className="text-[#006398]" />
              <h4 className="text-sm font-bold">Class-B Autoclave Sterility</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every instrument pouch is vacuum-sterilized, chemical-strip tested, and opened directly chairside.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-[#002541]">
              <Eye className="w-5 h-5 text-[#006398]" />
              <h4 className="text-sm font-bold">Transparent Procedure Pricing</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              No surprise bills. Detailed explanations and itemized quotations provided before any clinical intervention.
            </p>
          </div>
        </div>

        {/* Reassurance & Direct Booking Card */}
        <div className="rounded-2xl bg-[#002541] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">
              Ready for a calm, attentive dental visit?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Schedule your checkup or consult with our Eastlea team directly on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-5 py-3 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer"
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
