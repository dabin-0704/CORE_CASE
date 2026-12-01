import React from 'react';
import { VisualPatternType, CategoryType } from '../types';

interface AccessoryVisualProps {
  category: CategoryType;
  patternType: VisualPatternType;
  accentColor: string;
  bgGradient: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AccessoryVisual: React.FC<AccessoryVisualProps> = ({
  category,
  patternType,
  accentColor,
  bgGradient,
  size = 'md',
}) => {
  const containerSize = {
    sm: 'w-32 h-36',
    md: 'w-48 h-52',
    lg: 'w-64 h-64',
  }[size];

  if (category === 'straps') {
    return (
      <div
        className={`relative ${containerSize} mx-auto flex items-center justify-center p-4`}
      >
        {/* Lanyard Strap Visual with hanging beads/ribbons */}
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          {/* Top Loop Connection */}
          <div className="w-8 h-8 rounded-full border-2 border-slate-400 flex items-center justify-center bg-white shadow-sm">
            <div className="w-4 h-4 rounded-full border border-slate-300" />
          </div>

          {/* Hanging Charms depending on pattern */}
          {patternType === 'strap-dot-beads' && (
            <div className="flex flex-col items-center space-y-1 my-2">
              <span className="w-4 h-4 rounded bg-cyan-400 font-['Press_Start_2P'] text-[6px] text-black flex items-center justify-center shadow">
                8
              </span>
              <span className="w-5 h-5 rounded bg-pink-500 flex items-center justify-center text-[10px] text-white">
                👾
              </span>
              <span className="w-4 h-4 rounded-full bg-emerald-400 shadow" />
              <span className="w-6 h-6 rounded bg-slate-900 border border-cyan-400 text-cyan-300 font-['Press_Start_2P'] text-[6px] flex items-center justify-center shadow">
                ♥
              </span>
              <span className="w-4 h-4 rounded-full bg-cyan-300 shadow" />
            </div>
          )}

          {patternType === 'strap-angel-pearl' && (
            <div className="flex flex-col items-center space-y-1.5 my-2">
              <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-slate-200 to-purple-200 shadow-inner border border-white" />
              <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-100 to-white shadow-md border border-purple-200 flex items-center justify-center text-xs">
                🕊️
              </span>
              <span className="w-4 h-4 rotate-45 bg-purple-300/80 shadow border border-purple-200" />
              <span className="w-5 h-5 rounded-full bg-white shadow-inner border border-slate-300" />
              <span className="text-sm">✝️</span>
            </div>
          )}

          {patternType === 'strap-ballet-ribbon' && (
            <div className="flex flex-col items-center space-y-1 my-2">
              <span className="text-2xl filter drop-shadow-[0_2px_8px_rgba(244,114,182,0.8)]">
                🎀
              </span>
              <span className="w-4 h-4 rounded-full bg-pink-300 shadow border border-pink-100" />
              <span className="w-4 h-4 rounded-full bg-white shadow border border-pink-200" />
              <span className="text-base">🩰</span>
              <span className="w-3.5 h-3.5 rounded-full bg-rose-400 shadow" />
            </div>
          )}

          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">
            PHONE WRISTLET STRAP
          </div>
        </div>
      </div>
    );
  }

  if (category === 'airpods') {
    return (
      <div
        className={`relative ${containerSize} mx-auto flex items-center justify-center p-4`}
      >
        {/* AirPods Pro Case Shell */}
        <div
          className={`relative w-36 h-28 sm:w-44 sm:h-32 rounded-[28px] p-3 flex flex-col justify-between overflow-hidden bg-gradient-to-b ${bgGradient} border-2 border-white/20 shadow-xl`}
        >
          {/* Hanging Carabiner Clip */}
          <div className="absolute -top-3 -right-2 w-7 h-7 rounded-full border-2 border-slate-400 bg-slate-900 shadow-md flex items-center justify-center z-20">
            <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />
          </div>

          {/* Lid seam line */}
          <div className="w-full h-0.5 bg-black/40 border-b border-white/10" />

          {/* Center Graphic Icon */}
          <div className="my-auto text-center">
            {patternType === 'airpods-dot' && (
              <div className="space-y-1">
                <div className="text-2xl filter drop-shadow">👾</div>
                <div className="font-['Press_Start_2P'] text-[6px] text-cyan-300">
                  ARCADE 8-BIT
                </div>
              </div>
            )}
            {patternType === 'airpods-angel' && (
              <div className="space-y-1">
                <div className="text-2xl filter drop-shadow">🕊️</div>
                <div className="font-serif italic text-xs text-purple-200">
                  Seraph Wings
                </div>
              </div>
            )}
            {patternType === 'airpods-ballet' && (
              <div className="space-y-1">
                <div className="text-2xl filter drop-shadow">🎀</div>
                <div className="font-['Dancing_Script'] text-sm text-pink-200 font-bold">
                  Satin Bow
                </div>
              </div>
            )}
          </div>

          {/* LED Indicator Dot */}
          <div className="mx-auto w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-sm" />
        </div>
      </div>
    );
  }

  // MagSafe Wallet & Grip Stand
  return (
    <div
      className={`relative ${containerSize} mx-auto flex items-center justify-center p-4`}
    >
      <div
        className={`relative w-36 h-48 sm:w-40 sm:h-52 rounded-2xl p-4 flex flex-col justify-between overflow-hidden bg-gradient-to-b ${bgGradient} border-2 border-white/20 shadow-xl`}
      >
        {/* Card Slot Inset Cutout at top */}
        <div className="w-full h-7 rounded-lg bg-black/40 border border-white/10 flex items-center px-2">
          <div className="w-full h-1 bg-white/20 rounded-full" />
        </div>

        {/* Center Aesthetic Emblem */}
        <div className="my-auto text-center space-y-1.5">
          {patternType === 'magsafe-dot' && (
            <>
              <div className="text-3xl">👾</div>
              <div className="font-['Press_Start_2P'] text-[6px] text-cyan-300">
                SNAPPY WALLET
              </div>
            </>
          )}
          {patternType === 'magsafe-angel' && (
            <>
              <div className="text-3xl">🕊️</div>
              <div className="font-serif italic text-xs text-purple-200">
                Celestial Stand
              </div>
            </>
          )}
          {patternType === 'magsafe-ballet' && (
            <>
              <div className="text-3xl">🎀</div>
              <div className="font-['Dancing_Script'] text-base text-pink-200 font-bold">
                Ballet Cardholder
              </div>
            </>
          )}
        </div>

        {/* MagSafe Magnet Alignment Indicator at bottom */}
        <div className="mx-auto w-8 h-8 rounded-full border border-dashed border-white/30 flex items-center justify-center">
          <div className="w-1.5 h-3 border border-white/40 rounded-xs" />
        </div>
      </div>
    </div>
  );
};
