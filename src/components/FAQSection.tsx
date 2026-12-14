import React, { useState, useMemo } from 'react';
import { ChevronDown, HelpCircle, MessageSquare, ExternalLink, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

type FAQCategory = 'all' | 'shipping' | 'returns' | 'care';

interface FAQItem {
  id: string;
  category: 'shipping' | 'returns' | 'care';
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  // 배송 & 주문 (shipping)
  {
    id: 'faq-ship-1',
    category: 'shipping',
    question: '주문 후 배송까지 얼마나 소요되나요?',
    answer:
      'CORE_CASE의 모든 완제 케이스와 액세서리는 친환경 완충 패키징을 거쳐 평일 기준 1~2영업일 이내 CJ대한통운으로 출고됩니다. 출고 후 통상 1~2일 내에 받아보실 수 있으며, 30,000원 이상 구매 시 전 지역 무료 배송 혜택이 적용됩니다.',
  },
  {
    id: 'faq-ship-2',
    category: 'shipping',
    question: '주문 완료 후 기종이나 디자인 옵션을 변경할 수 있나요?',
    answer:
      '결제 직후 "주문 접수" 상태에서는 고객센터를 통해 기종 및 디자인 옵션 변경이 가능합니다. 단, "상품 준비 및 출고" 단계로 넘어가 송장이 출력된 이후에는 즉시 택배 발송이 진행되므로 옵션 변경이나 주문 취소가 제한될 수 있습니다.',
  },
  {
    id: 'faq-ship-3',
    category: 'shipping',
    question: '실시간 배송 조회를 하려면 어떻게 해야 하나요?',
    answer:
      '화면 상단 우측의 [배송조회] 버튼이나 하단의 배송 조회 메뉴를 누르신 후, 주문 완료 시 발송된 주문 번호(예: CC-202611-XXXX)와 이메일을 입력하시면 실시간 택배 집하, 허브 이동, 기사님 배송 출발 상태를 확인하실 수 있습니다.',
  },
  // 교환 & 반품 (returns)
  {
    id: 'faq-ret-1',
    category: 'returns',
    question: '단순 변심으로 인한 교환 및 반품이 가능한가요?',
    answer:
      '상품을 수령하신 날로부터 7일 이내에 교환 및 반품 신청이 가능합니다. 단, 제품 개봉 및 보호 필름 훼손, 패키지 파손 시에는 전자상거래법에 의거하여 반품이 제한될 수 있습니다.',
  },
  {
    id: 'faq-ret-2',
    category: 'returns',
    question: '불량품이나 파손된 제품을 수령한 경우 어떻게 하나요?',
    answer:
      '초기 불량 또는 배송 중 파손 건에 대해서는 100% 무상 맞교환 및 회수를 보장합니다. 수령 즉시 카카오톡 플러스친구(@CORE_CASE) 또는 이메일(hello@corecase.com)로 파손 부위 사진과 주문 번호를 남겨주시면 즉시 새 제품을 맞교환 출고해 드립니다.',
  },
  {
    id: 'faq-ret-3',
    category: 'returns',
    question: 'CORE_CASE의 6개월 품질 보증(Warranty) 범위는 어떻게 되나요?',
    answer:
      '구매일로부터 6개월 이내에 정상적인 사용 환경에서 발생한 프레임 들뜸, 부속 이탈 등의 제조 결함에 대해 1회 무상 교환을 지원해 드립니다.',
  },
  // 제품 관리 & 품질 (care)
  {
    id: 'faq-care-1',
    category: 'care',
    question: '반투명 · 젤리 케이스의 변색을 줄이려면 어떻게 관리하나요?',
    answer:
      '직사광선이나 고온 다습한 환경에 장시간 노출될 경우 소재 특성상 변색이 빨라질 수 있습니다. 사용하지 않을 때는 서늘한 곳에 보관해 주시고, 먼지나 유분이 묻었을 때는 부드러운 마른 천으로 가볍게 닦아 관리해 주세요.',
  },
  {
    id: 'faq-care-2',
    category: 'care',
    question: '에포글라스 · 무광 매트 케이스와 비즈 스트랩은 어떻게 관리하나요?',
    answer:
      '에포글라스와 유광·입체 리본 케이스는 지문이 묻었을 때 안경 닦이용 극세사 천으로 부드럽게 닦아주시면 깔끔하게 유지됩니다. 무광 매트 케이스는 알코올 등 강한 유기용제 사용을 피해주시고, 비즈 폰 스트랩과 에어팟/버즈 케이스는 날카로운 물건과의 마찰이나 물기를 피해 보관해 주세요.',
  },
  {
    id: 'faq-care-3',
    category: 'care',
    question: '기종별 옵션과 리뷰를 미리 확인하고 고를 수 있나요?',
    answer:
      '네, 각 상품 카드의 [리뷰] 버튼이나 상세 페이지의 [옵션별 리뷰 보기]를 누르시면 디자인·색상, 타입, 기종별로 구분된 실제 구매자 후기를 필터링해 비교해 보실 수 있습니다.',
  },
  {
    id: 'faq-care-4',
    category: 'care',
    question: 'MagSafe(맥세이프) 충전기 및 카드지갑과 호환되는 제품은 무엇인가요?',
    answer:
      '상품명에 "맥세이프"가 표기된 케이스(무광 도트 맥세이프 케이스, 맥세이프 하트 날개 케이스)와 스티치 픽셀 에포글라스 케이스의 맥세이프 옵션 선택 시 맥세이프 충전기, 감성 리본톡 맥세이프 스마트톡, 더블 엔젤 스타 카드지갑과 안정적으로 호환됩니다.',
  },
];

export const FAQSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('all');
  const [openItemIds, setOpenItemIds] = useState<string[]>(['faq-ship-1', 'faq-care-1']);

  const toggleAccordion = (id: string) => {
    setOpenItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFAQs = useMemo(() => {
    if (activeCategory === 'all') return FAQ_DATA;
    return FAQ_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="faq" className="py-12 sm:py-24 bg-transparent border-b border-slate-900/10 relative break-keep">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 flex items-center justify-center gap-1.5">
            <HelpCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-500" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight break-keep">
            자주 묻는 질문 (FAQ)
          </h2>
          <p className="text-[12px] sm:text-sm text-slate-600 mt-2 font-normal leading-[1.65] break-keep">
            <span className="block sm:inline">배송 일정과 교환·반품 규정부터 소재별 관리법까지,</span>{' '}
            <span className="block sm:inline">자주 궁금해하시는 핵심 안내 사항을 한눈에 모았습니다.</span>
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-6 sm:mb-10">
          <div className="glass-panel p-1 sm:p-1.5 rounded-2xl flex flex-wrap justify-center gap-1 sm:gap-1.5 border border-white shadow-md">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              전체 보기 ({FAQ_DATA.length})
            </button>
            <button
              onClick={() => setActiveCategory('shipping')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                activeCategory === 'shipping'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Truck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>배송 & 주문</span>
            </button>
            <button
              onClick={() => setActiveCategory('returns')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                activeCategory === 'returns'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <RefreshCw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>교환 & 반품</span>
            </button>
            <button
              onClick={() => setActiveCategory('care')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                activeCategory === 'care'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>제품 관리 & 품질보증</span>
            </button>
          </div>
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-2.5 sm:space-y-3.5">
          {filteredFAQs.map((faq) => {
            const isOpen = openItemIds.includes(faq.id);
            const categoryLabel = {
              shipping: '배송 & 주문',
              returns: '교환 & 반품',
              care: '제품 관리 & 품질',
            }[faq.category];

            return (
              <div
                key={faq.id}
                className={`glass-panel rounded-xl sm:rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-pink-200 bg-white/90 shadow-lg' : 'border-white hover:border-pink-200/80'
                }`}
              >
                {/* Question Trigger Button */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-3.5 sm:p-5 text-left flex items-center justify-between gap-3 sm:gap-4 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5">
                    <span className="font-mono text-xs sm:text-sm font-bold text-pink-600 shrink-0">
                      Q.
                    </span>
                    <div>
                      <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                        {categoryLabel}
                      </span>
                      <h3 className="text-[13px] sm:text-sm font-bold text-slate-900 tracking-tight leading-snug break-keep">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-900/5 border border-slate-900/10 flex items-center justify-center shrink-0 text-slate-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-pink-100 text-pink-600 border-pink-200' : ''
                    }`}
                  >
                    <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </button>

                {/* Answer Collapsible Body */}
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 sm:px-5 sm:pb-5 border-t border-slate-900/5 text-[12px] sm:text-xs text-slate-600 leading-[1.7] pl-8 sm:pl-12 pr-4 sm:pr-6 break-keep">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Customer Helpdesk Banner Box */}
        <div className="mt-8 sm:mt-12 p-4 sm:p-6 rounded-2xl glass-panel border border-white flex flex-col sm:flex-row items-center justify-between gap-3.5 sm:gap-4 text-center sm:text-left break-keep">
          <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">
                찾으시는 답변이 없으신가요?
              </div>
              <p className="text-[11.5px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
                <span className="block sm:inline">평일 10:00~18:00 실시간 카카오톡 상담원이</span>{' '}
                <span className="block sm:inline">친절히 안내해 드립니다.</span>
              </p>
            </div>
          </div>

          <a
            href="https://pf.kakao.com"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto justify-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-extrabold text-[11px] sm:text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-md whitespace-nowrap shrink-0"
          >
            <span>1:1 실시간 문의하기</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
