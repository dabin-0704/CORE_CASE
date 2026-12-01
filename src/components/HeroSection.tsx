import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Zap, Sparkles, Heart } from 'lucide-react';
import { CoreType, Product } from '../types';

interface HeroSectionProps {
  activeCore: CoreType;
  onSelectCore: (core: CoreType) => void;
  featuredProducts: Record<string, Product>;
  totalProducts: number;
  onOpenProductDetail: (product: Product) => void;
  onExploreCatalog: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeCore,
  onSelectCore,
  featuredProducts,
  totalProducts,
  onOpenProductDetail,
  onExploreCatalog,
}) => {
  // Determine current hero theme key & featured product based on activeCore
  const heroKey = activeCore;
  const currentProduct =
    activeCore === 'all'
      ? featuredProducts['ballet'] || featuredProducts['dot']
      : featuredProducts[activeCore] || featuredProducts['ballet'];

  // Core metadata styling
  const coreThemes = {
    all: {
      tag: 'DOT-CORE · ANGELCORE · BALLETCORE SELECT SHOP',
      headline: 'CORE_CASE: Dot, Angel & Ballet',
      headlineFont:
        "font-['Plus_Jakarta_Sans'] font-extrabold text-[1.65rem] sm:text-[2.9rem] lg:text-[3.25rem] tracking-tight",
      subtextLines: [
        '도트·엔젤·발레 세 가지 무드를 한곳에 담은',
        '완제 폰케이스부터 에어팟·스트랩·맥세이프까지,',
        '오늘의 취향에 맞는 나만의 코어를 골라보세요.',
      ],
      subtextFont:
        "font-sans text-[12px] sm:text-[15.5px] leading-[1.7] tracking-[-0.01em] text-slate-600 font-medium",
      accentColor: '#0f172a',
      btnBg: 'bg-slate-900 text-white hover:bg-slate-800 border border-slate-900',
      badgeBorder: 'border-slate-300/80 text-slate-700 bg-white/85',
      glowClass: 'from-sky-200/40 via-purple-200/35 to-pink-200/40',
    },
    dot: {
      tag: 'PASTEL POLKA DOT & PIXEL STITCH DROP',
      headline: 'Pastel Polka Dots & Stitch Charm',
      headlineFont:
        "font-['Fredoka'] font-bold text-[1.7rem] sm:text-5xl lg:text-[3.4rem] tracking-tight",
      subtextLines: [
        '스티치·캔디 땡땡이·무광 맥세이프 케이스부터',
        '도트 별 유선이어폰과 유광 에어팟 케이스까지,',
        '톡톡 튀는 도트코어 데일리 무드를 만나보세요.',
      ],
      subtextFont:
        "font-['Jua'] text-[12px] sm:text-[15.5px] leading-[1.7] tracking-normal text-slate-600",
      accentColor: '#0284c7',
      btnBg: 'bg-sky-300 text-sky-950 hover:bg-sky-200 border border-sky-400/50',
      badgeBorder: 'border-sky-300 text-sky-800 bg-sky-100/80',
      glowClass: 'from-sky-300/35 to-cyan-200/25',
    },
    angel: {
      tag: 'STAR ANGEL WINGS, MUSIC FAIRY & AURORA DROP',
      headline: 'Dreamy Angel Wings & Starry Aura',
      headlineFont:
        "font-['Fraunces'] italic font-semibold text-[1.75rem] sm:text-5xl lg:text-[3.4rem] tracking-tight",
      subtextLines: [
        '스타엔젤문·하트 날개·음악 요정 케이스부터',
        '오로라 비즈 스트랩·카드지갑·에어팟 케이스까지,',
        '별빛 가득한 몽환적 엔젤코어를 느껴보세요.',
      ],
      subtextFont:
        "font-['Gowun_Dodum'] text-[12px] sm:text-[15.5px] leading-[1.7] tracking-[-0.01em] text-slate-700 font-normal",
      accentColor: '#9333ea',
      btnBg: 'bg-purple-300 text-purple-950 hover:bg-purple-200 border border-purple-400/50',
      badgeBorder: 'border-purple-300 text-purple-800 bg-purple-100/80',
      glowClass: 'from-purple-300/35 to-indigo-200/25',
    },
    ballet: {
      tag: 'RIBBON CHECK, PEARL GLOSS & MIRROR BLOOM DROP',
      headline: 'Lovely Ribbons, Check & Pearl Glow',
      headlineFont:
        "font-['Cormorant_Garamond'] italic font-bold text-[1.85rem] sm:text-5xl lg:text-[3.55rem] tracking-tight",
      subtextLines: [
        '리본 체크·입체 리본·물결 미러 케이스부터',
        '리본 스마트톡과 캔디 리본 에어팟 케이스까지,',
        '설레는 발레코어 무드를 일상 속에 담아보세요.',
      ],
      subtextFont:
        "font-['Gowun_Batang'] text-[12px] sm:text-[15.5px] leading-[1.75] tracking-[-0.01em] text-slate-700 font-normal",
      accentColor: '#db2777',
      btnBg: 'bg-pink-300 text-pink-950 hover:bg-pink-200 border border-pink-400/50',
      badgeBorder: 'border-pink-300 text-pink-800 bg-pink-100/80',
      glowClass: 'from-pink-300/35 to-rose-200/25',
    },
  }[heroKey];

  return (
    <section className="relative lg:min-h-[82vh] flex items-center pt-4 pb-10 sm:pt-8 sm:pb-14 overflow-hidden border-b border-slate-900/10">
      {/* Dynamic Ambient Pastel Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute top-1/4 left-1/3 w-[260px] h-[260px] sm:w-[520px] sm:h-[520px] rounded-full blur-[100px] sm:blur-[140px] bg-gradient-to-tr ${coreThemes.glowClass} animate-soft-pulse`}
        />
        <div className="absolute -bottom-20 right-10 w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-[100px] sm:blur-[130px] bg-white/50" />
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Core Switcher Segmented Control */}
        <div className="flex justify-center mb-5 sm:mb-10">
          <div className="glass-panel p-1 sm:p-1.5 rounded-2xl flex flex-wrap justify-center gap-1 sm:gap-1.5 border border-white/90 shadow-lg max-w-full">
            <button
              onClick={() => onSelectCore('all')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-xs font-bold tracking-wider transition-all whitespace-nowrap ${
                activeCore === 'all'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ALL CORES
            </button>
            <button
              onClick={() => onSelectCore('dot')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-xs font-bold tracking-wider transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                activeCore === 'dot'
                  ? 'bg-sky-200/80 text-sky-950 border border-sky-300/60 shadow-md shadow-sky-300/30'
                  : 'text-slate-600 hover:text-sky-600'
              }`}
            >
              <Heart
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${
                  activeCore === 'dot'
                    ? 'text-sky-600 fill-sky-400'
                    : 'text-sky-400 fill-sky-400'
                }`}
              />
              <span>DOT-CORE</span>
            </button>
            <button
              onClick={() => onSelectCore('angel')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-xs font-bold tracking-wider transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                activeCore === 'angel'
                  ? 'bg-purple-200/70 text-purple-950 border border-purple-300/60 shadow-md shadow-purple-300/30'
                  : 'text-slate-600 hover:text-purple-600'
              }`}
            >
              <Heart
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${
                  activeCore === 'angel'
                    ? 'text-purple-500 fill-white'
                    : 'text-slate-400 fill-white'
                }`}
              />
              <span>ANGELCORE</span>
            </button>
            <button
              onClick={() => onSelectCore('ballet')}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-xs font-bold tracking-wider transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                activeCore === 'ballet'
                  ? 'bg-pink-200/80 text-pink-950 border border-pink-300/60 shadow-md shadow-pink-300/30'
                  : 'text-slate-600 hover:text-pink-600'
              }`}
            >
              <Heart
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${
                  activeCore === 'ballet'
                    ? 'text-pink-600 fill-pink-400'
                    : 'text-pink-400 fill-pink-400'
                }`}
              />
              <span>BALLETCORE</span>
            </button>
          </div>
        </div>

        {/* Hero 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-5 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <div className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full border text-[9.5px] sm:text-xs font-semibold tracking-wide sm:tracking-wider transition-colors duration-300 max-w-full ${coreThemes.badgeBorder}`}>
              <span
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-ping shrink-0"
                style={{ backgroundColor: coreThemes.accentColor }}
              />
              <span className="uppercase tracking-wider sm:tracking-widest truncate">
                {coreThemes.tag}
              </span>
            </div>

            {/* Main Headline */}
            <h1
              className={`text-slate-900 leading-[1.15] ${coreThemes.headlineFont} sm:min-h-[96px] flex items-center justify-center lg:justify-start`}
              style={heroKey === 'dot' ? undefined : { textWrap: 'balance' }}
            >
              {heroKey === 'dot' ? (
                <span className="relative inline-block">
                  <span aria-hidden="true" className="dot-core-polka-outline">
                    {coreThemes.headline}
                  </span>
                  <span className="dot-core-polka-title absolute inset-0 pointer-events-none select-none">
                    {coreThemes.headline}
                  </span>
                </span>
              ) : heroKey === 'ballet' ? (
                <span className="ballet-core-satin-title">
                  {coreThemes.headline}
                </span>
              ) : heroKey === 'angel' ? (
                <span className="angel-core-aura-title">
                  {coreThemes.headline}
                </span>
              ) : (
                coreThemes.headline
              )}
            </h1>

            {/* Subtitle (Clean 3-line sentence cadence) */}
            {coreThemes.subtextLines.length > 0 ? (
              <p className={`max-w-xl mx-auto lg:mx-0 ${coreThemes.subtextFont}`}>
                {coreThemes.subtextLines.map((line, index) => (
                  <span key={index} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ) : null}

            {/* Action CTA Group */}
            <div className="pt-1 sm:pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4">
              <button
                onClick={() => onOpenProductDetail(currentProduct)}
                className={`w-full sm:w-auto px-5 py-3 sm:px-8 sm:py-4 rounded-xl font-extrabold text-[11px] sm:text-xs tracking-wider uppercase transition-all transform hover:-translate-y-0.5 shadow-lg flex items-center justify-center gap-2 group ${coreThemes.btnBg}`}
              >
                <span className="truncate">{currentProduct.koreanName} 옵션 보기</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1 shrink-0" />
              </button>
              <button
                onClick={onExploreCatalog}
                className="w-full sm:w-auto px-5 py-3 sm:px-7 sm:py-4 rounded-xl font-bold text-[11px] sm:text-xs tracking-wider uppercase glass-panel hover:bg-white text-slate-800 transition-all border border-white text-center shadow-md"
              >
                전체 디자인 둘러보기 ({totalProducts}종)
              </button>
            </div>

            {/* Proof Metrics Strip */}
            <div className="pt-3.5 sm:pt-5 border-t border-slate-900/10 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <div className="text-xs sm:text-xl font-black text-slate-900 flex items-center gap-1 whitespace-nowrap">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 shrink-0" />
                  <span>2.5m~3.5m</span>
                </div>
                <div className="text-[10px] sm:text-xs text-slate-600 leading-tight mt-0.5">미군 밀스펙 낙하 방지</div>
              </div>
              <div>
                <div className="text-xs sm:text-xl font-black text-slate-900 flex items-center gap-1 whitespace-nowrap">
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 shrink-0" />
                  <span>MagSafe</span>
                </div>
                <div className="text-[10px] sm:text-xs text-slate-600 leading-tight mt-0.5">N52 강력 자석링 탑재</div>
              </div>
              <div>
                <div className="text-xs sm:text-xl font-black text-slate-900 flex items-center gap-1 whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-500 shrink-0" />
                  <span>65% Recycled</span>
                </div>
                <div className="text-[10px] sm:text-xs text-slate-600 leading-tight mt-0.5">업사이클링 친환경 수지</div>
              </div>
            </div>

          </div>

          {/* Right Hero Stage: Real Studio Photo Display */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[240px] sm:max-w-[340px] lg:max-w-none flex flex-col items-center">
              {/* Product Info Card Badge */}
              <div className="absolute top-2 right-2 sm:-top-3 sm:-right-3 z-30 bg-white/95 backdrop-blur-md px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-pink-200/80 shadow-lg flex items-center gap-1.5">
                <span className="text-[10px] sm:text-[11px] font-black text-slate-900 uppercase tracking-wider font-mono tabular-nums">
                  ₩{currentProduct.price.toLocaleString()}
                </span>
              </div>

              {/* Real Studio Photograph */}
              {currentProduct.imageUrl && (
                <div
                  onClick={() => onOpenProductDetail(currentProduct)}
                  className="relative cursor-pointer flex flex-col items-center justify-center p-3.5 sm:p-6 bg-white rounded-2xl sm:rounded-3xl shadow-[0_18px_45px_rgba(236,72,153,0.14)] border border-white/90 group w-full"
                >
                  <img
                    src={currentProduct.imageUrl}
                    alt={currentProduct.koreanName}
                    referrerPolicy="no-referrer"
                    className="h-[210px] sm:h-[360px] lg:h-[430px] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {currentProduct.source && (
                    <div className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] font-medium text-slate-500">
                      출처: {currentProduct.source}
                    </div>
                  )}
                </div>
              )}

              {/* Floating Action Quick Button */}
              <div className="mt-3 sm:mt-5 flex justify-center">
                <button
                  onClick={() => onOpenProductDetail(currentProduct)}
                  className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl glass-panel text-[11px] sm:text-xs font-bold text-slate-800 hover:bg-white border border-white transition-all flex items-center gap-1.5 shadow-md"
                >
                  <span>✨ 디자인 상세 및 옵션 보기</span>
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
