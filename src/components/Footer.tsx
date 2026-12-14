import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { CoreType } from '../types';

interface FooterProps {
  onSelectCore: (core: CoreType) => void;
  onNavigateSection: (sectionId: string) => void;
  onShowToast: (msg: string) => void;
  onOpenOrderTracking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCore,
  onNavigateSection,
  onShowToast,
  onOpenOrderTracking,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    onShowToast('💌 10% 웰컴 할인 쿠폰(CORE10)이 발송되었습니다!');
    setEmail('');
  };

  return (
    <footer className="bg-white/60 backdrop-blur-xl border-t border-slate-900/10 pt-10 pb-8 sm:pt-16 sm:pb-12 text-slate-600 text-[11.5px] sm:text-xs">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-7 sm:gap-10 pb-8 sm:pb-12 border-b border-slate-900/10">
          
          {/* Brand & Slogan */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-slate-900 text-white font-black flex items-center justify-center text-xs sm:text-sm shadow">
                C
              </div>
              <span className="font-extrabold text-base sm:text-lg tracking-wider text-slate-900">
                CORE<span className="text-pink-500">_CASE</span>
              </span>
            </div>
            <p className="text-slate-600 text-[11.5px] sm:text-xs leading-[1.65] max-w-xs">
              <span className="block">도트코어·엔젤코어·발레코어 감성의 테크 액세서리 숍.</span>
              <span className="block">매일 새로운 무드로 나만의 기기를 스타일링해 보세요.</span>
            </p>
            <div className="text-[10.5px] sm:text-[11px] text-slate-500">
              Seoul · Tokyo · New York · Paris
            </div>
          </div>

          {/* Quick Links: Collections */}
          <div>
            <h4 className="text-slate-900 font-bold text-[11px] sm:text-xs uppercase tracking-wider mb-3 sm:mb-4">
              COLLECTIONS
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              <li>
                <button
                  onClick={() => {
                    onSelectCore('dot');
                    onNavigateSection('catalog');
                  }}
                  className="hover:text-sky-600 transition-colors inline-flex items-center gap-1.5 text-left"
                >
                  <Heart className="w-3.5 h-3.5 text-sky-400 fill-sky-400 shrink-0" />
                  <span>Dot-Core (Pastel Polka Dots & Stitch Charm)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCore('angel');
                    onNavigateSection('catalog');
                  }}
                  className="hover:text-purple-600 transition-colors inline-flex items-center gap-1.5 text-left"
                >
                  <Heart className="w-3.5 h-3.5 text-slate-400 fill-white shrink-0" />
                  <span>Angelcore (Dreamy Angel Wings & Starry Aura)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCore('ballet');
                    onNavigateSection('catalog');
                  }}
                  className="hover:text-pink-600 transition-colors inline-flex items-center gap-1.5 text-left"
                >
                  <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 shrink-0" />
                  <span>Balletcore (Lovely Ribbons, Check & Pearl Glow)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-slate-900 font-bold text-[11px] sm:text-xs uppercase tracking-wider mb-3 sm:mb-4">
              CUSTOMER CARE
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {onOpenOrderTracking && (
                <li>
                  <button
                    onClick={onOpenOrderTracking}
                    className="text-pink-600 hover:text-pink-500 font-bold transition-colors flex items-center gap-1.5"
                  >
                    <span>📦 실시간 주문 / 배송 조회</span>
                  </button>
                </li>
              )}
              <li>
                <button
                  onClick={() => onNavigateSection('faq')}
                  className="hover:text-slate-900 transition-colors"
                >
                  자주 묻는 질문 (FAQ)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('credit')}
                  className="hover:text-slate-900 transition-colors"
                >
                  크레딧 (Credit)
                </button>
              </li>
              <li>운영시간: 평일 10:00 - 18:00 (주말/공휴일 휴무)</li>
              <li>카카오톡 플러스친구: @CORE_CASE</li>
              <li>무료 배송 기준: 3만원 이상 구매 시</li>
              <li>품질 보증: 6개월 무상 교환 프로그램</li>
              <li>기업 제휴 및 B2B 대량 문의: hello@corecase.com</li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div>
            <h4 className="text-slate-900 font-bold text-[11px] sm:text-xs uppercase tracking-wider mb-1.5 sm:mb-2">
              JOIN THE CORE CLUB
            </h4>
            <p className="text-slate-600 text-[11.5px] sm:text-xs mb-3 sm:mb-4 leading-[1.65]">
              <span className="block">신규 한정 드롭 컬렉션 알림과</span>
              <span className="block">첫 구매 10% 할인 쿠폰을 받아보세요.</span>
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일 주소를 입력하세요"
                className="w-full bg-white/90 border border-slate-200 rounded-xl px-3.5 py-2 sm:py-2.5 text-[11.5px] sm:text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-pink-400"
              />
              <button
                type="submit"
                className="w-full py-2 sm:py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-[11px] sm:text-xs uppercase tracking-wider hover:bg-slate-800 transition-colors shadow"
              >
                10% 웰컴 쿠폰 받기
              </button>
            </form>

            {subscribed && (
              <div className="text-[11px] text-emerald-600 font-bold mt-2">
                ✓ 구독 완료! 쿠폰코드: <strong>CORE10</strong>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[10.5px] sm:text-[11px] gap-3 sm:gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div>
              © 2026 CORE_CASE Co., Ltd. All rights reserved. Designed for Aesthetic Tech Lovers.
            </div>
            <div className="text-slate-500 font-medium">
              본 웹사이트는 AI를 활용하여 제작되었습니다.
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-1">
            <span className="hover:text-slate-800 cursor-pointer">이용약관</span>
            <span className="hover:text-slate-800 cursor-pointer">개인정보처리방침</span>
            <span className="hover:text-slate-800 cursor-pointer">통신판매업신고 제2026-서울강남-0912호</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
