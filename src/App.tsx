/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ScreenId } from './types';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { WhatsAppFloating } from './components/WhatsAppFloating';
import { BookingModal } from './components/BookingModal';
import { HomeScreen } from './components/screens/HomeScreen';
import { TrustScreen } from './components/screens/TrustScreen';
import { TreatmentsScreen } from './components/screens/TreatmentsScreen';
import { RoadmapScreen } from './components/screens/RoadmapScreen';
import { ReviewsScreen } from './components/screens/ReviewsScreen';
import { ContactScreen } from './components/screens/ContactScreen';
import { Rows, LayoutList, SlidersHorizontal, X } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingTreatment, setBookingTreatment] = useState('Routine Checkup & Cleaning');
  const [viewMode, setViewMode] = useState<'screen' | 'continuous'>('continuous');
  const [showDevRibbon, setShowDevRibbon] = useState(false);

  const handleOpenBooking = (treatmentName?: string) => {
    if (treatmentName) {
      setBookingTreatment(treatmentName);
    }
    setIsBookingOpen(true);
  };

  const handleSelectScreen = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const screens = [
    { id: 'home' as ScreenId, name: '1. Home', subtitle: 'Hero & Practice Overview' },
    { id: 'trust' as ScreenId, name: '2. Trust', subtitle: 'Guarantees & 4.5 Rating' },
    { id: 'treatments' as ScreenId, name: '3. Treatments', subtitle: 'Specialized Procedures' },
    { id: 'roadmap' as ScreenId, name: '4. Roadmap', subtitle: 'Interactive Scope' },
    { id: 'reviews' as ScreenId, name: '5. Reviews', subtitle: 'Real Harare Feedback' },
    { id: 'contact' as ScreenId, name: '6. Surgery', subtitle: '15 Norwich Ave & Map' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-sky-100 selection:text-slate-900">
      {/* Top Fixed Header */}
      <Navbar
        currentScreen={currentScreen}
        onSelectScreen={handleSelectScreen}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Screen Switcher / Quick Navigation Ribbon (Optional Presenter Tool) */}
      {showDevRibbon && (
        <aside aria-label="Screen Switcher Ribbon" className="pt-28 sm:pt-32 pb-2 bg-white/95 backdrop-blur-xs border-b border-slate-200 shadow-2xs">
          <div className="max-w-[72rem] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar py-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1 hidden md:inline">
                Screens:
              </span>
              {screens.map((sc) => {
                const isActive = currentScreen === sc.id && viewMode === 'screen';
                return (
                  <button
                    key={sc.id}
                    onClick={() => {
                      setViewMode('screen');
                      handleSelectScreen(sc.id);
                    }}
                    className={`px-3 py-1.5 rounded-full font-semibold shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#002541] text-white shadow-xs'
                        : 'bg-sky-50 text-[#006398] hover:bg-sky-100'
                    }`}
                  >
                    {sc.name}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
              <button
                onClick={() => setViewMode(viewMode === 'screen' ? 'continuous' : 'screen')}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-[#002541] font-semibold hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer bg-white"
              >
                {viewMode === 'continuous' ? (
                  <LayoutList className="w-4 h-4 text-[#006398]" />
                ) : (
                  <Rows className="w-4 h-4 text-[#006398]" />
                )}
                <span>
                  {viewMode === 'continuous' ? 'Single Screen' : 'Full Page'}
                </span>
              </button>

              <button
                onClick={() => setShowDevRibbon(false)}
                title="Hide Switcher Ribbon"
                className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 pb-20 md:pb-0 ${showDevRibbon ? 'pt-2' : 'pt-24 sm:pt-28 lg:pt-32'}`}>
        {viewMode === 'screen' ? (
          // Tabbed Single Screen View matching exact design screenshots
          <div>
            {currentScreen === 'home' && (
              <HomeScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Routine Checkup & Cleaning')}
              />
            )}

            {currentScreen === 'trust' && (
              <TrustScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Gentle Dental Consultation')}
              />
            )}

            {currentScreen === 'treatments' && (
              <TreatmentsScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('General Treatment Consultation')}
              />
            )}

            {currentScreen === 'roadmap' && (
              <RoadmapScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={(name) => handleOpenBooking(name)}
              />
            )}

            {currentScreen === 'reviews' && (
              <ReviewsScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Routine Cleaning & Check-up')}
              />
            )}

            {currentScreen === 'contact' && (
              <ContactScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Appointment Booking')}
              />
            )}
          </div>
        ) : (
          // Continuous / Full Scroll View
          <div className="divide-y divide-slate-200">
            <section id="screen-home">
              <HomeScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Routine Checkup & Cleaning')}
              />
            </section>
            <section id="screen-trust">
              <TrustScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Gentle Dental Consultation')}
              />
            </section>
            <section id="screen-treatments">
              <TreatmentsScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('General Treatment Consultation')}
              />
            </section>
            <section id="screen-roadmap">
              <RoadmapScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={(name) => handleOpenBooking(name)}
              />
            </section>
            <section id="screen-reviews">
              <ReviewsScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Routine Cleaning & Check-up')}
              />
            </section>
            <section id="screen-contact">
              <ContactScreen
                onSelectScreen={handleSelectScreen}
                onOpenBooking={() => handleOpenBooking('Appointment Booking')}
              />
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onSelectScreen={handleSelectScreen} />

      {/* Mobile Safe-Area Bottom Navigation Bar */}
      <BottomNav
        currentScreen={currentScreen}
        onSelectScreen={handleSelectScreen}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloating />

      {/* Interactive Booking & Triage Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialTreatment={bookingTreatment}
      />
    </div>
  );
}
