import React, { useState } from 'react';
import { ScreenId } from '../types';
import { CLINIC_PHONE, CLINIC_PHONE_DISPLAY, getWhatsAppUrl } from '../data/treatments';
import { ToothIcon, WhatsAppIcon } from './icons';
import { Phone, ArrowRight, ShieldCheck, Check, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onSelectScreen,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'trust', label: 'Trust & Guarantees' },
    { id: 'treatments', label: 'Treatments' },
    { id: 'roadmap', label: 'Scope Roadmap' },
    { id: 'reviews', label: 'Patient Reviews' },
    { id: 'contact', label: 'Contact & Surgery' },
  ];

  const handleNavClick = (screen: ScreenId) => {
    onSelectScreen(screen);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-slate-200/90 shadow-2xs">
      {/* Top Emergency Announcement Bar */}
      <div className="bg-[#0B3B60] text-white h-8 sm:h-9 px-3 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-[72rem] mx-auto h-full flex items-center justify-between text-[11px] sm:text-xs font-medium">
          <div className="flex items-center gap-2 truncate min-w-0 pr-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="truncate text-slate-100">
              <span className="sm:hidden">Gentle Dental Care • Eastlea</span>
              <span className="hidden sm:inline">Gentle Dental Care in Eastlea • 15 Norwich Ave Surgery</span>
            </span>
          </div>
          <a
            href={getWhatsAppUrl('Hi Eastlea Dental Clinic, I would like to book a dental appointment')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-emerald-300 transition-colors shrink-0"
          >
            <WhatsAppIcon size={14} className="text-emerald-300" />
            <span className="hidden sm:inline">Book Appointment on WhatsApp</span>
            <span className="sm:hidden">WhatsApp Booking</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div>
        <div className="h-16 sm:h-20 max-w-[72rem] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Brand Identity */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 sm:gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398] rounded-xl p-1 cursor-pointer min-w-0 flex-1 sm:flex-initial"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#002541] flex items-center justify-center text-white shadow-xs transition-colors group-hover:bg-[#0b3b60] shrink-0">
              <ToothIcon size={20} className="text-white" />
            </div>
            <div className="flex flex-col min-w-0 truncate">
              <span className="text-sm sm:text-base font-bold text-[#002541] tracking-tight leading-snug truncate">
                Eastlea Dental Clinic
              </span>
              <span className="text-[11px] sm:text-xs text-slate-600 font-medium truncate hidden sm:block">
                Gentle Family &amp; Cosmetic Care
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm py-2 px-1 transition-colors cursor-pointer relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398] rounded-md ${
                    isActive
                      ? 'text-[#006398] font-bold'
                      : 'text-slate-600 font-medium hover:text-[#002541]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#006398] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Direct Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[#006398] hover:bg-slate-100 transition-colors text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398]"
            >
              <Phone className="w-4 h-4" />
              <span>{CLINIC_PHONE_DISPLAY}</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 h-9 sm:h-10 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold shadow-xs hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 shrink-0"
            >
              <WhatsAppIcon size={16} className="text-white" />
              <span>Book</span>
              <span className="hidden md:inline">on WhatsApp</span>
            </button>

            {/* Practice Credentials Badge Trigger (Shown on sm+ to save mobile bar space) */}
            <button
              onClick={() => handleNavClick('trust')}
              title="Verified Practice Credentials (MDPCZ)"
              className="hidden sm:flex w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#002541] items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398]"
            >
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#006398]" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl border border-slate-200 flex items-center justify-center text-[#002541] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006398] shrink-0"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                currentScreen === item.id
                  ? 'bg-slate-100 text-[#006398] font-bold'
                  : 'text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span>{item.label}</span>
              {currentScreen === item.id && (
                <Check className="w-4 h-4 text-[#006398]" />
              )}
            </button>
          ))}

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#006398] bg-slate-100"
            >
              <Phone className="w-4 h-4" />
              <span>Call Surgery: {CLINIC_PHONE_DISPLAY}</span>
            </a>
            <a
              href={getWhatsAppUrl('Hi Eastlea Dental Clinic, I would like to book a dental consultation')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#16a34a] hover:bg-[#15803d] text-white rounded-lg text-sm font-semibold shadow-xs"
            >
              <WhatsAppIcon size={18} className="text-white" />
              <span>Open WhatsApp Consultation</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
