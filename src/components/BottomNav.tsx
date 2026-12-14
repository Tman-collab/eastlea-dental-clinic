import React from 'react';
import { ScreenId } from '../types';
import { Home, Stethoscope, Calendar, MapPin } from 'lucide-react';

interface BottomNavProps {
  currentScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentScreen,
  onSelectScreen,
}) => {
  const navTabs = [
    {
      id: 'home' as ScreenId,
      label: 'Home',
      icon: Home,
      activeScreens: ['home'],
    },
    {
      id: 'treatments' as ScreenId,
      label: 'Treatments',
      icon: Stethoscope,
      activeScreens: ['treatments', 'trust'],
    },
    {
      id: 'roadmap' as ScreenId,
      label: 'Scope',
      icon: Calendar,
      activeScreens: ['roadmap'],
    },
    {
      id: 'contact' as ScreenId,
      label: 'Surgery',
      icon: MapPin,
      activeScreens: ['contact', 'reviews'],
    },
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 pb-safe bg-white border-t border-slate-200 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] md:hidden">
      <div className="flex justify-around items-center h-16 px-2">
        {navTabs.map((tab) => {
          const isActive = tab.activeScreens.includes(currentScreen);
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                onSelectScreen(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-1 min-w-[60px] min-h-[44px] transition-colors cursor-pointer active:scale-95 ${
                isActive
                  ? 'text-[#006398] font-bold'
                  : 'text-slate-500 hover:text-[#002541] font-medium'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] leading-tight tracking-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

