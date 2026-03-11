'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Globe, Menu } from 'lucide-react';
import type { AuthMode } from '@/components/auth/auth-flow';
import { SearchMenu } from './search-menu';
import { gsap } from 'gsap';

interface NavbarProps {
  onAuthOpen: (mode: AuthMode, hostIntent?: boolean) => void;
  isExpanded: boolean;
  onExpand: () => void;
}

type SearchSection = 'where' | 'when' | 'who' | null;

export function Navbar({ onAuthOpen, isExpanded, onExpand }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSearchSection, setActiveSearchSection] = useState<SearchSection>(null);
  const [hoveredSection, setHoveredSection] = useState<SearchSection>(null);

  const searchExpandedRef = useRef<HTMLDivElement>(null);
  const searchCompactRef = useRef<HTMLDivElement>(null);
  const navCenterRef = useRef<HTMLDivElement>(null);

  const whereRef = useRef<HTMLDivElement>(null);
  const whenRef = useRef<HTMLDivElement>(null);
  const whoRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const whereInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    gsap.set([searchCompactRef.current, searchExpandedRef.current, navCenterRef.current], {
      xPercent: -50,
      left: '50%',
      position: 'absolute'
    });
  }, []);

  useEffect(() => {
    if (activeSearchSection && highlightRef.current) {
      const targetRef =
        activeSearchSection === 'where' ? whereRef.current :
          activeSearchSection === 'when' ? whenRef.current :
            whoRef.current;

      if (targetRef) {
        gsap.to(highlightRef.current, {
          autoAlpha: 1,
          left: targetRef.offsetLeft,
          width: targetRef.offsetWidth,
          duration: 0.35,
          ease: 'power3.inOut'
        });
        if (activeSearchSection === 'where') {
          whereInputRef.current?.focus();
        }
      }
    } else if (!activeSearchSection && highlightRef.current) {
      gsap.to(highlightRef.current, {
        autoAlpha: 0,
        duration: 0.25,
        ease: 'power2.in'
      });
    }
  }, [activeSearchSection]);

  useEffect(() => {
    if (isExpanded) {
      gsap.to(searchCompactRef.current, {
        autoAlpha: 0,
        y: 20,
        scale: 0.8,
        duration: 0.25,
        visibility: 'hidden',
        ease: 'power2.in',
      });
      gsap.to(searchExpandedRef.current, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        visibility: 'visible',
        ease: 'power2.out',
        delay: 0.1
      });
      gsap.to(navCenterRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 0.3,
        visibility: 'visible',
        delay: 0.15,
        ease: 'power2.out'
      });
    } else {
      gsap.to(searchExpandedRef.current, {
        autoAlpha: 0,
        y: -30,
        scale: 0.7,
        duration: 0.25,
        visibility: 'hidden',
        ease: 'power2.in',
        onComplete: () => setActiveSearchSection(null)
      });
      gsap.to(searchCompactRef.current, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.35,
        visibility: 'visible',
        ease: 'power2.out',
        delay: 0.05
      });
      gsap.to(navCenterRef.current, {
        autoAlpha: 0,
        y: -40,
        duration: 0.2,
        visibility: 'hidden',
        ease: 'power2.in'
      });
    }
  }, [isExpanded]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ease-in-out ${isExpanded ? 'h-[175px]' : 'h-20'
        }`}
    >
      {/* 1. Gradient Header Background - Subtle transition from white to off-white for depth */}
      <div
        className={`absolute inset-0 bg-gradient-to-b from-white via-white to-neutral-50 transition-all duration-300 ${isExpanded ? 'h-[175px]' : 'h-20 shadow-sm'
          } z-20`}
      />

      {/* 2. Global Dim Overlay - Darkens EVERYTHING behind the white header */}
      {activeSearchSection && (
        <div
          className="fixed inset-0 z-10 bg-black/35 transition-opacity duration-300 pointer-events-auto"
          onClick={() => setActiveSearchSection(null)}
        ></div>
      )}

      {/* 3. Main Header Content - On top of everything */}
      <div className="max-w-[2520px] mx-auto xl:px-20 md:px-10 sm:px-2 px-4 h-full relative z-30">
        <div className="flex flex-row items-center justify-between h-20 relative z-40">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 transition-transform active:scale-95 shrink-0">
            <div className="relative h-10 w-32">
              <Image
                src="/logo-brown.svg"
                alt="Arya Stay"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Right Section */}
          <div className="flex flex-row items-center gap-1 shrink-0">
            <button
              onClick={() => onAuthOpen('signup', true)}
              className="hidden md:block text-[14px] font-semibold py-3 px-4 rounded-full hover:bg-neutral-100/80 transition whitespace-nowrap text-neutral-800"
            >
              Become a host
            </button>
            <button className="p-3 hover:bg-neutral-100/80 rounded-full transition">
              <Globe size={18} className="text-neutral-700" />
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-[12px] border border-[#DDDDDD] hover:shadow-md rounded-full flex items-center transition bg-white ml-2 relative"
            >
              <Menu size={16} className="text-[#222222] stroke-[2px]" />
            </button>
          </div>
        </div>

        {/* Center Container for Expanded Tabs */}
        <div
          ref={navCenterRef}
          className="hidden md:flex items-center gap-10 top-0 mt-4 pointer-events-auto"
        >
          {/* Homes Tab */}
          <div className="flex flex-col items-center group cursor-pointer relative">
            <div className="flex flex-row items-center gap-2 pb-3">
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 32 32" className="w-full h-full">
                  <path d="M16 1L1 16h4v15h22V16h4L16 1z" fill="#D17036" />
                  <path d="M14 31h4v-8h-4z" fill="#513621" />
                </svg>
              </div>
              <span className="text-[16px] font-semibold text-neutral-900">Homes</span>
            </div>
            {/* Active Indicator Line */}
            <div className="absolute bottom-0 w-full h-[2px] bg-neutral-900 rounded-full"></div>
          </div>

          {/* Experiences Tab */}
          <div className="flex flex-col items-center group cursor-pointer opacity-60 hover:opacity-100 transition relative">
            <div className="flex flex-row items-center gap-2 pb-3">
              <div className="relative">
                <div className="w-9 h-9 flex items-center justify-center">
                  <svg viewBox="0 0 32 32" className="w-8 h-8">
                    <path d="M16 0C11.58 0 8 3.58 8 8c0 3.32 2.03 6.16 4.9 7.3L11 26c-.3 1.8 1.1 3.4 2.9 3.4h4.2c1.8 0 3.2-1.6 2.9-3.4l-1.9-10.7c2.87-1.14 4.9-3.98 4.9-7.3 0-4.42-3.58-8-8-8z" fill="#FF5A5F" />
                    <path d="M11 26l-.3 1.8c-.1.6.4 1.2 1 1.2h8.6c.6 0 1.1-.6 1-1.2l-.3-1.8H11z" fill="#484848" opacity="0.8" />
                    <circle cx="16" cy="8" r="4" fill="white" opacity="0.3" />
                  </svg>
                </div>
                <div className="absolute -top-3 -right-6 bg-[#3C3C3C] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] shadow-sm flex items-center gap-0.5">
                  <span className="text-[7px]">HPW</span> NEW
                </div>
              </div>
              <span className="text-[16px] font-medium text-neutral-800">Experiences</span>
            </div>
          </div>

          {/* Services Tab */}
          <div className="flex flex-col items-center group cursor-pointer opacity-60 hover:opacity-100 transition relative">
            <div className="flex flex-row items-center gap-2 pb-3">
              <div className="relative">
                <div className="w-9 h-9 flex items-center justify-center">
                  <svg viewBox="0 0 64 64" className="w-8 h-8">
                    <path d="M32 8c-13.25 0-24 10.75-24 24h48c0-13.25-10.75-24-24-24z" fill="#4A4A4A" />
                    <path d="M32 4s-2 0-2 2v2h4V6s0-2-2-2z" fill="#9B9B9B" />
                    <rect x="6" y="32" width="52" height="4" rx="2" fill="#222222" />
                    <circle cx="32" cy="12" r="1.5" fill="white" opacity="0.4" />
                  </svg>
                </div>
                <div className="absolute -top-3 -right-6 bg-[#3C3C3C] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[4px] shadow-sm flex items-center gap-0.5">
                  <span className="text-[7px]">HPW</span> NEW
                </div>
              </div>
              <span className="text-[16px] font-medium text-neutral-800">Services</span>
            </div>
          </div>
        </div>

        {/* Compact Navbar Pill */}
        <div
          ref={searchCompactRef}
          style={{ visibility: 'hidden' }}
          onClick={() => {
            onExpand();
            setActiveSearchSection('where');
          }}
          className="top-[14px] flex items-center bg-white border border-neutral-200 rounded-full py-1.5 pl-4 pr-1.5 shadow-sm hover:shadow-md transition cursor-pointer min-w-[360px] gap-3"
        >
          <div className="flex items-center gap-2 pl-2">
            <div className="w-5 h-5 relative">
              <svg viewBox="0 0 32 32" className="block w-full h-full fill-neutral-800">
                <path d="M16 1L1 16h4v15h22V16h4L16 1zm2 28h-4v-8h4v8z"></path>
              </svg>
            </div>
            <span className="text-[14px] font-bold text-neutral-900">Anywhere</span>
          </div>
          <div className="w-[1px] h-4 bg-neutral-200"></div>
          <span className="text-[14px] font-bold text-neutral-900">Anytime</span>
          <div className="w-[1px] h-4 bg-neutral-200"></div>
          <span className="text-[14px] font-medium text-neutral-600">Add guests</span>

          <div className="bg-brand-secondary p-2.5 rounded-full text-white transition active:scale-95 shadow-sm ml-auto">
            <Search size={14} strokeWidth={4} />
          </div>
        </div>

        {/* Expanded Search Bar Container */}
        <div
          ref={searchExpandedRef}
          className="top-[82px] w-full max-w-[850px] px-6 pointer-events-auto"
        >
          <div
            className={`relative border rounded-full flex flex-row items-center transition-all h-[66px] ${activeSearchSection ? 'bg-[#ebebeb] border-transparent shadow-none' : 'bg-white border-neutral-200 shadow-[0_3px_12px_rgba(0,0,0,0.08)]'
              }`}
          >
            {/* Sliding Highlight Pill */}
            <div
              ref={highlightRef}
              className="absolute top-0 bottom-0 bg-white rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.2)] opacity-0 pointer-events-none z-10"
            />

            {/* WHERE Section */}
            <div
              ref={whereRef}
              onMouseEnter={() => setHoveredSection('where')}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={(e) => { e.stopPropagation(); setActiveSearchSection('where'); }}
              className={`flex-[1.4] flex flex-col px-8 h-full justify-center rounded-full transition-all duration-200 cursor-pointer relative group z-20 ${activeSearchSection === 'where' ? '' : 'hover:bg-neutral-200/50'
                }`}
            >
              <span className="text-[12px] font-bold text-neutral-900 tracking-wide">Where</span>
              <input
                ref={whereInputRef}
                type="text"
                placeholder="Search destinations"
                className="bg-transparent border-none outline-none text-[14px] text-neutral-800 placeholder-neutral-500 mt-0.5 w-full font-medium"
              />
            </div>

            <div className={`w-[1px] h-8 bg-neutral-200 shrink-0 transition-opacity duration-200 ${(activeSearchSection === 'where' || activeSearchSection === 'when' || hoveredSection === 'where' || hoveredSection === 'when') ? 'opacity-0' : 'opacity-100'}`}></div>

            {/* WHEN Section */}
            <div
              ref={whenRef}
              onMouseEnter={() => setHoveredSection('when')}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={(e) => { e.stopPropagation(); setActiveSearchSection('when'); }}
              className={`flex-1 flex flex-col px-8 h-full justify-center rounded-full transition-all duration-200 cursor-pointer relative z-20 ${activeSearchSection === 'when' ? '' : 'hover:bg-neutral-200/50'
                }`}
            >
              <span className="text-[12px] font-bold text-neutral-900 tracking-wide">When</span>
              <span className="text-[14px] text-neutral-500 mt-0.5 truncate font-medium">Add dates</span>
            </div>

            <div className={`w-[1px] h-8 bg-neutral-200 shrink-0 transition-opacity duration-200 ${(activeSearchSection === 'when' || activeSearchSection === 'who' || hoveredSection === 'when' || hoveredSection === 'who') ? 'opacity-0' : 'opacity-100'}`}></div>

            {/* WHO Section */}
            <div
              ref={whoRef}
              onMouseEnter={() => setHoveredSection('who')}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={(e) => { e.stopPropagation(); setActiveSearchSection('who'); }}
              className={`flex-[1.2] flex flex-row items-center justify-between pl-8 pr-2 h-full rounded-full transition-all duration-200 cursor-pointer relative z-20 ${activeSearchSection === 'who' ? '' : 'hover:bg-neutral-200/50'
                }`}
            >
              <div className="flex flex-col">
                <span className="text-[12px] font-bold text-neutral-900 tracking-wide">Who</span>
                <span className="text-[14px] text-neutral-500 mt-0.5 font-medium whitespace-nowrap">Add guests</span>
              </div>

              <button
                style={{
                  transition: 'all 0.45s cubic-bezier(0.2, 0, 0, 1)'
                }}
                className={`flex items-center justify-center gap-2 rounded-full active:scale-95 z-30 shrink-0 ${activeSearchSection
                    ? 'py-3.5 px-6 ml-4 bg-brand-secondary text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)]'
                    : 'w-12 h-12 ml-4 bg-brand-secondary text-white hover:bg-opacity-95'
                  }`}
              >
                <Search size={18} strokeWidth={4} />
                <span
                  style={{
                    transition: 'all 0.3s ease-out',
                    transitionDelay: activeSearchSection ? '0.1s' : '0s'
                  }}
                  className={`font-bold text-[16px] tracking-tight ${activeSearchSection ? 'opacity-100 max-w-[100px] inline-block' : 'opacity-0 max-w-0 hidden'}`}
                >
                  Search
                </span>
              </button>
            </div>
          </div>

          {/* Detailed Search Dropdowns */}
          <SearchMenu activeSection={activeSearchSection} />
        </div>
      </div>

      {isMenuOpen && (
        <div className="fixed inset-0 z-[70]">
          <div className="absolute inset-0" onClick={() => setIsMenuOpen(false)}></div>
          <div className="absolute top-[80px] right-20 w-[240px] bg-white rounded-xl shadow-[0_2px_16px_rgba(0,0,0,0.12)] border border-neutral-100 py-2 animate-in fade-in zoom-in duration-200">
            <div className="flex flex-col">
              <button onClick={() => { onAuthOpen('signup'); setIsMenuOpen(false); }} className="px-4 py-3 text-left text-sm font-semibold hover:bg-neutral-100 transition">Sign up</button>
              <button onClick={() => { onAuthOpen('login'); setIsMenuOpen(false); }} className="px-4 py-3 text-left text-sm hover:bg-neutral-100 transition">Log in</button>
              <div className="h-[1px] bg-neutral-200 my-2"></div>
              <button onClick={() => { onAuthOpen('signup', true); setIsMenuOpen(false); }} className="px-4 py-3 text-left text-sm hover:bg-neutral-100 transition">Become a host</button>
              <button className="px-4 py-3 text-left text-sm hover:bg-neutral-100 transition">Help Center</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
