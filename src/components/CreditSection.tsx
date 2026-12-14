import React, { useState } from 'react';
import { Award, Sparkles, User } from 'lucide-react';

type CreditOwner = 'all' | 'me' | 'ai';

interface CreditRow {
  id: string;
  owner: 'me' | 'ai';
  label: string;
  content: string;
}

const CREDIT_ROWS: CreditRow[] = [
  {
    id: 'credit-me-1',
    owner: 'me',
    label: '내가 한 것',
    content:
      '에이블리에서 웹사이트 콘셉트와 분위기에 어울리는 폰케이스 상품 이미지를 탐색하고, 상품 및 옵션을 등록함.',
  },
  {
    id: 'credit-me-2',
    owner: 'me',
    label: '내가 한 것',
    content:
      '리뷰 기능에 적용할 프롬프트를 제공하여 리뷰 말투와 작성 형식 등을 구체적으로 설정함.',
  },
  {
    id: 'credit-me-3',
    owner: 'me',
    label: '내가 한 것',
    content:
      '각 코어의 메인 타이틀에 사용할 폰트와 디자인 방향을 결정함.',
  },
  {
    id: 'credit-me-4',
    owner: 'me',
    label: '내가 한 것',
    content:
      '3만 원 이상 구매 시 무료배송이 적용되도록 배송비 정책 관련 프롬프트를 제공함.',
  },
  {
    id: 'credit-me-5',
    owner: 'me',
    label: '내가 한 것',
    content:
      '할인 쿠폰 기능에 대한 아이디어를 제안하여 웹사이트의 추가적인 혜택 기능을 구상함.',
  },
  {
    id: 'credit-ai-1',
    owner: 'ai',
    label: 'AI가 한 것',
    content:
      '각 코어에 등록된 상품의 특징을 바탕으로 코어별 소개 및 설명 문구를 작성함.',
  },
  {
    id: 'credit-ai-2',
    owner: 'ai',
    label: 'AI가 한 것',
    content:
      '고객이 주문한 상품의 배송 현황을 확인할 수 있도록 배송 추적 기능을 활성화함.',
  },
  {
    id: 'credit-ai-3',
    owner: 'ai',
    label: 'AI가 한 것',
    content:
      '등록된 상품을 상품 특성에 따라 카테고리별로 분류하고 정리함.',
  },
  {
    id: 'credit-ai-4',
    owner: 'ai',
    label: 'AI가 한 것',
    content:
      '고객이 원하는 상품을 쉽게 찾을 수 있도록 검색 기능을 활성화함.',
  },
  {
    id: 'credit-ai-5',
    owner: 'ai',
    label: 'AI가 한 것',
    content:
      '고객이 자주 묻는 질문을 확인할 수 있도록 FAQ 기능을 활성화함.',
  },
];

export const CreditSection: React.FC = () => {
  const [filter, setFilter] = useState<CreditOwner>('all');

  const visibleRows =
    filter === 'all'
      ? CREDIT_ROWS
      : CREDIT_ROWS.filter((row) => row.owner === filter);

  return (
    <section id="credit" className="py-12 sm:py-24 bg-white/15 border-b border-slate-900/10 relative break-keep">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
          <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 flex items-center justify-center gap-1.5">
            <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-500" />
            <span>Credit</span>
          </div>
          <h2 className="text-[22px] sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug break-keep">
            <span className="block sm:inline">크레딧 –</span>{' '}
            <span className="block sm:inline">내가 한 것과 AI가 한 것</span>
          </h2>
          <p className="text-[12px] sm:text-sm text-slate-600 mt-2 font-normal leading-[1.65] break-keep">
            <span className="block sm:inline">웹사이트 기획과 콘셉트·정책 설계에서 내가 직접 진행한 작업과</span>{' '}
            <span className="block sm:inline">AI가 구현한 핵심 기능의 역할 분담을 표로 정리했습니다.</span>
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="glass-panel p-1 sm:p-1.5 rounded-2xl flex flex-wrap justify-center gap-1 sm:gap-1.5 border border-white shadow-md">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              전체 보기 ({CREDIT_ROWS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('me')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                filter === 'me'
                  ? 'bg-pink-200/80 text-pink-950 border border-pink-300/60 shadow-md'
                  : 'text-slate-600 hover:text-pink-600'
              }`}
            >
              <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>내가 한 것 (5)</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('ai')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                filter === 'ai'
                  ? 'bg-purple-200/75 text-purple-950 border border-purple-300/60 shadow-md'
                  : 'text-slate-600 hover:text-purple-600'
              }`}
            >
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>AI가 한 것 (5)</span>
            </button>
          </div>
        </div>

        {/* Credit Table */}
        <div className="glass-panel rounded-2xl sm:rounded-3xl border border-white shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/80 border-b border-slate-900/10 text-[10.5px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  <th scope="col" className="hidden sm:table-cell py-3 px-3 sm:py-4 sm:px-5 w-16 text-center">
                    No.
                  </th>
                  <th scope="col" className="py-3 px-2.5 sm:py-4 sm:px-5 w-24 sm:w-36 whitespace-nowrap">
                    구분
                  </th>
                  <th scope="col" className="py-3 px-3 sm:py-4 sm:px-6">
                    역할 및 작업 내용
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/10 text-[12px] sm:text-sm">
                {visibleRows.map((row, idx) => {
                  const isMe = row.owner === 'me';
                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors ${
                        isMe
                          ? 'bg-white/55 hover:bg-pink-50/60'
                          : 'bg-white/40 hover:bg-purple-50/60'
                      }`}
                    >
                      <td className="hidden sm:table-cell py-3 px-3 sm:py-4 sm:px-5 text-center font-mono text-[11px] sm:text-xs font-bold text-slate-400">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-2.5 sm:py-4 sm:px-5 align-top sm:align-middle whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg text-[10.5px] sm:text-xs font-bold border ${
                            isMe
                              ? 'bg-pink-50/90 text-pink-700 border-pink-200/80'
                              : 'bg-purple-50/90 text-purple-700 border-purple-200/80'
                          }`}
                        >
                          {isMe ? (
                            <User className="w-3 h-3 shrink-0" />
                          ) : (
                            <Sparkles className="w-3 h-3 shrink-0" />
                          )}
                          <span>{row.label}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-3 sm:py-4 sm:px-6 text-slate-700 leading-[1.65] font-medium break-keep">
                        {row.content}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
