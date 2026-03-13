import {
  Minus,
  Plus,
  Calendar,
  Navigation,
  Building2,
  Palmtree,
  Mountain,
  Utensils,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';

interface SearchMenuProps {
  activeSection: 'where' | 'when' | 'who' | null;
}

export function SearchMenu({ activeSection }: SearchMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lastSection = useRef<string | null>(null);

  const [guestCounts, setGuestCounts] = useState({
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0,
  });

  const updateCount = (key: keyof typeof guestCounts, delta: number) => {
    setGuestCounts(prev => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta)
    }));
  };

  useEffect(() => {
    if (cardRef.current) {
      const observer = new ResizeObserver(() => {
        gsap.to(cardRef.current, {
          height: 'auto',
          duration: 0.35,
          ease: "power2.out"
        });
      });
      const firstChild = cardRef.current.firstElementChild;
      if (firstChild) observer.observe(firstChild as HTMLElement);
      return () => observer.disconnect();
    }
  }, [activeSection]);

  useEffect(() => {
    const layout = activeSection ? {
      where: { left: '0%', xPercent: 7, width: '450px' },
      when: { left: '50%', xPercent: -50, width: '780px' },
      who: { left: '100%', xPercent: -105, width: '400px' }
    }[activeSection] : null;

    if (activeSection && cardRef.current && layout) {
      if (lastSection.current === null) {
        gsap.set(cardRef.current, { ...layout, opacity: 0, y: -15, scale: 0.98, height: 'auto' });
        gsap.to(cardRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "power2.out" });
      } else {
        gsap.to(cardRef.current, {
          ...layout,
          duration: 0.35,
          ease: "power3.inOut"
        });
      }
    }
    lastSection.current = activeSection;
  }, [activeSection]);

  if (!activeSection) return null;

  return (
    <div
      ref={containerRef}
      className="absolute top-full left-0 right-0 z-[70] pointer-events-none"
    >
      <div
        ref={cardRef}
        className="absolute -top-[2px] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.12)] rounded-[32px] mt-4 pointer-events-auto overflow-hidden border border-neutral-100"
      >
        <div className="relative w-full h-full">
          <div className="animate-in fade-in zoom-in-95 duration-300">
            {activeSection === 'where' && <WhereMenu />}
            {activeSection === 'when' && <WhenMenu />}
            {activeSection === 'who' && (
              <WhoMenu counts={guestCounts} onUpdate={updateCount} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function WhereMenu() {
  const regions = [
    { id: 'nearby', label: 'Nearby', sub: 'Find what\'s around you', icon: Navigation, color: 'text-blue-500' },
    { id: 'udaipur', label: 'Udaipur, Rajasthan', sub: 'For its stunning architecture', icon: Building2, color: 'text-blue-400' },
    { id: 'north-goa', label: 'North Goa, Goa', sub: 'Popular beach destination', icon: Palmtree, color: 'text-emerald-500' },
    { id: 'mumbai', label: 'Mumbai, Maharashtra', sub: 'For sights like Gateway of India', icon: Building2, color: 'text-blue-400' },
    { id: 'jaipur', label: 'Jaipur, Rajasthan', sub: 'For its stunning architecture', icon: Building2, color: 'text-blue-400' },
    { id: 'lonavala', label: 'Lonavala, Maharashtra', sub: 'For nature lovers', icon: Mountain, color: 'text-brand-secondary' },
    { id: 'delhi', label: 'New Delhi, Delhi', sub: 'For its top-notch dining', icon: Utensils, color: 'text-red-500' },
    { id: 'bangalore', label: 'Bengaluru, Karnataka', sub: 'For its vibrant tech culture', icon: Building2, color: 'text-blue-400' },
    { id: 'hyderabad', label: 'Hyderabad, Telangana', sub: 'For biryani and heritage', icon: Utensils, color: 'text-red-500' },
    { id: 'pune', label: 'Pune, Maharashtra', sub: 'For hills and weekend getaways', icon: Mountain, color: 'text-brand-secondary' },
    { id: 'kerala', label: 'Kochi, Kerala', sub: 'For backwaters and culture', icon: Palmtree, color: 'text-emerald-500' },
    { id: 'shimla', label: 'Shimla, Himachal Pradesh', sub: 'For cool mountain air', icon: Mountain, color: 'text-brand-secondary' },
    { id: 'agra', label: 'Agra, Uttar Pradesh', sub: 'For iconic landmarks', icon: Building2, color: 'text-blue-400' },
    { id: 'kolkata', label: 'Kolkata, West Bengal', sub: 'For art, food, and history', icon: Utensils, color: 'text-red-500' },
    { id: 'chennai', label: 'Chennai, Tamil Nadu', sub: 'For beaches and temples', icon: Palmtree, color: 'text-emerald-500' },
  ];

  return (
    <div className="py-6 w-full">
      <div className="px-8 flex flex-col gap-1">
        <h3 className="text-[12px] font-medium text-neutral-900 mb-4 px-4">Suggested destinations</h3>
        <div className="flex flex-col overflow-y-auto max-h-[min(520px,calc(100vh-260px))] pr-1">
          {regions.map((region) => (
            <div key={region.id} className="flex items-center gap-5 p-4 hover:bg-neutral-100 rounded-2xl cursor-pointer transition group">
              <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-white shadow-sm transition">
                <region.icon size={22} className={region.color} />
              </div>
              <div className="flex flex-col">
                <span className="text-[16px] font-medium text-neutral-900">{region.label}</span>
                <span className="text-[14px] text-neutral-500">{region.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhenMenu() {
  const [activeTab, setActiveTab] = useState<'dates' | 'months' | 'flexible'>('dates');

  return (
    <div className="py-1 px-2 w-full min-h-[550px]">
      <div className="flex flex-col items-center">
        {/* Tabs - Airbnb specific light grey pill */}
        <div className="flex bg-[#EBEBEB] p-1 rounded-full mb-6 mt-6">
          <button
            onClick={() => setActiveTab('dates')}
            className={`px-8 py-2 rounded-full text-[14px] font-bold transition-all duration-200 ${activeTab === 'dates' ? 'bg-white shadow-md text-black' : 'text-neutral-600 hover:bg-white/40'}`}
          >
            Dates
          </button>
          <button
            onClick={() => setActiveTab('months')}
            className={`px-8 py-2 rounded-full text-[14px] font-bold transition-all duration-200 ${activeTab === 'months' ? 'bg-white shadow-md text-black' : 'text-neutral-600 hover:bg-white/40'}`}
          >
            Months
          </button>
          <button
            onClick={() => setActiveTab('flexible')}
            className={`px-8 py-2 rounded-full text-[14px] font-bold transition-all duration-200 ${activeTab === 'flexible' ? 'bg-white shadow-md text-black' : 'text-neutral-600 hover:bg-white/40'}`}
          >
            Flexible
          </button>
        </div>

        <div className="w-full">
          {activeTab === 'dates' && <DatesView />}
          {activeTab === 'months' && <MonthsView />}
          {activeTab === 'flexible' && <FlexibleView />}
        </div>
      </div>
    </div>
  );
}

function DatesView() {
  const options = ['Exact dates', '± 1 day', '± 2 days', '± 3 days', '± 7 days', '± 14 days'];
  return (
    <div className="flex flex-col items-center w-full animate-in fade-in duration-300">
      <div className="flex gap-6 w-full px-6">
        <CalendarMonth month="March 2026" showLeft />
        <CalendarMonth month="April 2026" showRight />
      </div>
      <div className="flex gap-2 mt-8 ml-16 w-full overflow-x-auto no-scrollbar pb-2 justify-start">
        {options.map((opt, i) => (
          <button key={opt} className={`px-4 py-2 border rounded-full text-[12px] font-bold whitespace-nowrap transition-all duration-200 ${i === 0 ? 'border-black bg-neutral-100 shadow-sm' : 'border-neutral-200 hover:border-black active:scale-95'}`}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function MonthsView() {
  const [numMonths, setNumMonths] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleUpdate = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dy = clientY - centerY;
    const dx = clientX - centerX;
    const angle = Math.atan2(dy, dx);
    let degrees = (angle * 180) / Math.PI + 90;
    if (degrees < 0) degrees += 360;

    // Smooth step logic for 1 to 12 months
    const month = Math.max(1, Math.min(12, Math.round((degrees / 360) * 11) + 1));
    setNumMonths(month);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        handleUpdate(e.clientX, e.clientY);
      }
    };
    const handleMouseUp = () => {
      isDragging.current = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleUpdate]);

  const startDate = new Date();
  const endDate = new Date();
  endDate.setMonth(startDate.getMonth() + numMonths);

  const formatDateLong = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const progress = (numMonths - 1) / 11;
  const strokeDasharray = 238.7;
  const strokeDashoffset = strokeDasharray * progress;

  return (
    <div className="flex flex-col items-center py-4 w-full animate-in fade-in duration-300">
      <h2 className="text-[18px] font-semibold text-neutral-900 mb-4">When&apos;s your trip?</h2>

      <div
        ref={containerRef}
        className="relative w-[290px] h-[290px] mb-4 select-none cursor-pointer"
        onMouseDown={(e) => {
          isDragging.current = true;
          handleUpdate(e.clientX, e.clientY);
        }}
      >
        {/* Grey Broad Background Track */}
        <svg viewBox="0 0 100 100" className="absolute inset-x-0 w-full h-full transform -rotate-90 pointer-events-none">
          {/* Base track */}
          <circle
            cx="50" cy="50" r="38"
            fill="none"
            stroke="#F7F7F7"
            strokeWidth="20"
          />
          {/* Main Progress Arc - Using Theme Color */}
          <circle
            cx="50" cy="50" r="38"
            fill="none"
            stroke="url(#dialGradient)"
            strokeWidth="20"
            strokeDasharray={`${strokeDashoffset || 0.1} ${strokeDasharray}`}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out"
          />
          <defs>
            <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              {/* Brand secondary colors */}
              <stop offset="0%" stopColor="#D17036" />
              <stop offset="100%" stopColor="#A85524" />
            </linearGradient>
          </defs>
        </svg>

        {/* Solid White Center Label Area */}
        <div className="absolute inset-[72px] rounded-full flex items-center justify-center bg-white shadow-2xl z-10 pointer-events-none">
          <div className="flex flex-col items-center">
            <span className="text-[86px] font-bold text-[#222222] leading-[1] tabular-nums tracking-tighter">{numMonths}</span>
            <span className="text-[16px] font-semibold text-[#717171] -mt-1">months</span>
          </div>
        </div>

        {/* Subtle Indicator Dots */}
        <div className="absolute inset-0 pointer-events-none z-20">
          {Array.from({ length: 12 }, (_, i) => i).map((dotIndex) => {
            const angle = (dotIndex / 11) * 360 - 90;
            const rad = (angle * Math.PI) / 180;
            return (
              <div
                key={`dot-${dotIndex}`}
                className={`absolute w-[3px] h-[3px] rounded-full transition-colors duration-200 ${dotIndex < numMonths ? 'bg-white' : 'bg-black/10'}`}
                style={{
                  left: `${50 + 38 * Math.cos(rad)}%`,
                  top: `${50 + 38 * Math.sin(rad)}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            );
          })}
        </div>

        {/* Selecter Knob - White with theme color dot */}
        <div
          className="absolute w-12 h-12 bg-white rounded-full transition-all duration-200 ease-out pointer-events-none z-30 shadow-[0_4px_10px_rgba(0,0,0,0.15)] border border-neutral-100/50 flex items-center justify-center"
          style={{
            left: `${50 + 38 * Math.cos(progress * 2 * Math.PI - Math.PI / 2)}%`,
            top: `${50 + 38 * Math.sin(progress * 2 * Math.PI - Math.PI / 2)}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
        </div>
      </div>

      {/* Date Range Footer - Exact Airbnb weights and underlines */}
      <div className="flex flex-row items-center gap-4 text-[15px] font-bold text-[#222222]">
        <div className="border-b-[1.5px] border-black pb-0.5 leading-tight">
          {formatDateLong(startDate)}
        </div>
        <span className="text-[#717171] font-normal">to</span>
        <div className="border-b-[1.5px] border-black pb-0.5 leading-tight">
          {formatDateLong(endDate)}
        </div>
      </div>
    </div>
  );
}

function FlexibleView() {
  const months = [
    { m: 'March', y: '2026' },
    { m: 'April', y: '2026' },
    { m: 'May', y: '2026' },
    { m: 'June', y: '2026' },
    { m: 'July', y: '2026' },
    { m: 'August', y: '2026' }
  ];
  return (
    <div className="flex flex-col items-center py-2 w-full animate-in fade-in duration-300">
      <div className="text-center mb-12">
        <h2 className="text-[18px] font-bold text-neutral-900 mb-4 tracking-tight">How long would you like to stay?</h2>
        <div className="flex gap-2 justify-center">
          {['Weekend', 'Week', 'Month'].map((opt) => (
            <button key={opt} className="px-4 py-2 border border-neutral-200 rounded-full text-[14px] font-bold hover:border-brand-secondary hover:text-brand-secondary transition-all duration-200 active:scale-95">
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="text-center w-full px-8">
        <h2 className="text-[18px] font-bold text-neutral-900 mb-4 tracking-tight">When do you want to go?</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar w-full justify-center pb-4">
          {months.map((item) => (
            <div key={`${item.m}-${item.y}`} className="flex flex-col items-center gap-4 p-8 border border-neutral-200 rounded-[24px] min-w-[140px] cursor-pointer hover:border-brand-secondary hover:bg-neutral-50 transition-all duration-200 group">
              <Calendar size={32} className="text-[#717171] group-hover:text-brand-secondary transition-colors" />
              <div className="flex flex-col items-center">
                <span className="text-[14px] font-bold text-[#222222]">{item.m}</span>
                <span className="text-[12px] text-[#717171] font-semibold">{item.y}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CalendarMonth({ month, showLeft, showRight }: { month: string, showLeft?: boolean, showRight?: boolean }) {
  const daysData = [
    { key: 'sunday', label: 'S' },
    { key: 'monday', label: 'M' },
    { key: 'tuesday', label: 'T' },
    { key: 'wednesday', label: 'W' },
    { key: 'thursday', label: 'T' },
    { key: 'friday', label: 'F' },
    { key: 'saturday', label: 'S' }
  ];
  return (
    <div className="flex-1 px-4 relative select-none">
      <div className="flex items-center justify-between mb-6">
        <div className="w-8 h-8 flex items-center justify-center">
          {showLeft && <ChevronLeft size={20} className="cursor-pointer hover:bg-neutral-100 rounded-full p-1 transition" />}
        </div>
        <h3 className="font-bold text-[16px] text-[#222222] tracking-tight">{month}</h3>
        <div className="w-8 h-8 flex items-center justify-center">
          {showRight && <ChevronRight size={20} className="cursor-pointer hover:bg-neutral-100 rounded-full p-1 transition" />}
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {daysData.map(day => <div key={day.key} className="text-[12px] font-bold text-black tracking-wide">{day.label}</div>)}
        {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
          <div key={`day-${day}`} className="h-12 w-12 flex items-center justify-center cursor-pointer hover:bg-black rounded-full transition-all text-[13px] font-semibold text-[#222222] hover:text-white">
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

interface WhoMenuProps {
  counts: { adults: number, children: number, infants: number, pets: number };
  onUpdate: (key: keyof WhoMenuProps['counts'], delta: number) => void;
}

function WhoMenu({ counts, onUpdate }: WhoMenuProps) {
  const guests: { key: keyof WhoMenuProps['counts'], label: string, sub: string, link?: boolean }[] = [
    { key: 'adults', label: 'Adults', sub: 'Ages 13 or above' },
    { key: 'children', label: 'Children', sub: 'Ages 2–12' },
    { key: 'infants', label: 'Infants', sub: 'Under 2' },
    { key: 'pets', label: 'Pets', sub: 'Bringing a service animal?', link: true },
  ];

  return (
    <div className="py-6 w-full animate-in fade-in zoom-in-95 duration-300">
      <div className="px-10 py-4 flex flex-col gap-4">
        {guests.map((g) => (
          <div key={g.key} className="flex items-center justify-between group pb-6 border-b border-neutral-200">
            <div className="flex flex-col">
              <span className="text-[16px] font-bold text-[#222222] tracking-tight">{g.label}</span>
              <span className={`text-[14px] ${g.link ? 'text-[#717171] underline cursor-pointer' : 'text-[#717171] font-semibold'}`}>{g.sub}</span>
            </div>
            <div className="flex items-center gap-5">
              <button
                onClick={() => onUpdate(g.key, -1)}
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center hover:border-brand-secondary active:bg-neutral-100 transition disabled:opacity-30 group"
                disabled={counts[g.key] === 0}
              >
                <Minus size={18} className="text-[#717171] group-hover:text-brand-secondary" />
              </button>
              <span className="w-5 text-center text-[16px] font-bold tabular-nums">{counts[g.key]}</span>
              <button
                onClick={() => onUpdate(g.key, 1)}
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center hover:border-brand-secondary active:bg-neutral-100 transition group"
              >
                <Plus size={18} className="text-[#717171] group-hover:text-brand-secondary" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
