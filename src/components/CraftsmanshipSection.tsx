import React from 'react';
import { ShieldCheck, Zap, Recycle, Camera, Sparkles, Award } from 'lucide-react';

export const CraftsmanshipSection: React.FC = () => {
  return (
    <section id="craftsmanship" className="py-12 sm:py-24 bg-transparent border-b border-slate-900/10 relative break-keep">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-16">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500">
            Engineered For Protection & Aesthetic
          </span>
          <h2 className="text-[22px] sm:text-4xl font-black text-slate-900 tracking-tight leading-snug mt-1 break-keep">
            <span className="block sm:inline">CORE_CASE의</span>{' '}
            <span className="block sm:inline">테크놀로지 & 장인정신</span>
          </h2>
          <p className="text-[12px] sm:text-sm text-slate-600 mt-2.5 sm:mt-3 font-normal leading-[1.7] max-w-lg mx-auto break-keep">
            감각적인 에스테틱 그래픽 뒤에 숨은 2.5m 밀스펙 보호력과 환경을 생각한 지속 가능한 소재의 조화를 경험해 보세요.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          
          {/* Bento Card 1: 2.5m MIL-SPEC Drop Protection */}
          <div className="md:col-span-2 glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white flex flex-col justify-between relative overflow-hidden group hover:border-sky-200 transition-all">
            <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-48 h-48 sm:w-64 sm:h-64 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4 sm:mb-6">
                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-[17px] sm:text-2xl font-bold text-slate-900 mb-1.5 sm:mb-2 leading-snug break-keep">
                2.5m MIL-SPEC 밀스펙 낙하 보호
              </h3>
              <p className="text-slate-600 text-[12px] sm:text-sm leading-[1.7] max-w-md break-keep">
                EcoShock™ 코너 몰딩이 낙하 충격을 95% 이상 분산하며, 울트라 바운스 모델은 최대 3.5m 낙하 테스트를 통과했습니다.
              </p>
            </div>
            <div className="mt-5 sm:mt-8 pt-3.5 sm:pt-4 border-t border-slate-900/10 flex flex-wrap gap-3 sm:gap-4 text-[11px] sm:text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                4각 에어쿠션 챔버
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                전면 1.4mm 스크린 립 보호
              </span>
            </div>
          </div>

          {/* Bento Card 2: MagSafe Strong Magnetic */}
          <div className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white flex flex-col justify-between hover:border-purple-200 transition-all">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4 sm:mb-6">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-base sm:text-xl font-bold text-slate-900 mb-1.5 sm:mb-2 leading-snug break-keep">
                N52 강력 MagSafe 내장
              </h3>
              <p className="text-slate-600 text-[12px] sm:text-xs leading-[1.7] break-keep">
                강력한 네오디뮴 마그넷을 정밀 매립해 무선 충전기와 카드지갑이 흔들림 없이 밀착됩니다.
              </p>
            </div>
            <div className="text-[11px] sm:text-xs font-bold text-purple-600 mt-4 sm:mt-6 font-mono">
              STRONG ATTRACTION ⚡
            </div>
          </div>

          {/* Bento Card 3: Camera Ring Protection */}
          <div className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white flex flex-col justify-between hover:border-pink-200 transition-all">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center mb-4 sm:mb-6">
                <Camera className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-base sm:text-xl font-bold text-slate-900 mb-1.5 sm:mb-2 leading-snug break-keep">
                시그니처 카메라 링 베젤
              </h3>
              <p className="text-slate-600 text-[12px] sm:text-xs leading-[1.7] break-keep">
                렌즈보다 2.2mm 높게 설계된 알루미늄 보호 링이 일상 속 스크래치를 막고 시그니처 룩을 완성합니다.
              </p>
            </div>
            <div className="text-[11px] sm:text-xs font-bold text-pink-600 mt-4 sm:mt-6 font-mono">
              RAISED BEZEL RING 📸
            </div>
          </div>

          {/* Bento Card 4: Eco Recycled */}
          <div className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white flex flex-col justify-between hover:border-emerald-200 transition-all">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 sm:mb-6">
                <Recycle className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-base sm:text-xl font-bold text-slate-900 mb-1.5 sm:mb-2 leading-snug break-keep">
                65% 업사이클 리사이클 수지
              </h3>
              <p className="text-slate-600 text-[12px] sm:text-xs leading-[1.7] break-keep">
                수거된 폐 케이스와 재생 플라스틱을 고온 재가공해 탄생한 환경을 생각하는 지속 가능 케이스입니다.
              </p>
            </div>
            <div className="text-[11px] sm:text-xs font-bold text-emerald-600 mt-4 sm:mt-6 font-mono">
              CIRCULAR RECOVERY 🌿
            </div>
          </div>

          {/* Bento Card 5: Dual Layer Anti-Yellowing & Anti-Scratch */}
          <div className="md:col-span-3 glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 hover:border-amber-200 transition-all">
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-amber-600">
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>QUALITY GUARANTEE</span>
              </div>
              <h3 className="text-[17px] sm:text-2xl font-bold text-slate-900 leading-snug break-keep">
                <span className="block sm:inline">변색 없는 UV 저항 코팅 &</span>{' '}
                <span className="block sm:inline">스크래치 방지 듀얼 레이어</span>
              </h3>
              <p className="text-slate-600 text-[12px] sm:text-xs max-w-xl leading-[1.7] break-keep">
                자외선 황변을 막는 고순도 수지와 스크래치 방지 코팅으로 오랜 시간이 지나도 처음처럼 맑고 선명한 색감을 유지합니다.
              </p>
            </div>
            <div className="flex flex-row sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0 shrink-0">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">100%</span>
              <span className="text-[11px] sm:text-xs text-slate-500 whitespace-nowrap">품질 보증 교환 지원</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
