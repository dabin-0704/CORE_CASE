import React from 'react';
import { Star, CheckCircle, Heart } from 'lucide-react';
import { Review } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews }) => {
  return (
    <section className="py-12 sm:py-20 bg-white/25 border-b border-slate-900/10">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 sm:mb-12">
          <div>
            <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
              Verified Buyer Reviews
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              실제 구매자 리얼 후기
            </h2>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 mt-3 md:mt-0 text-[11px] sm:text-xs text-slate-600">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
              ))}
            </div>
            <span className="font-extrabold text-slate-900 font-mono text-xs sm:text-sm">4.9 / 5.0</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">누적 리뷰 2,400+건</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {reviews.map((rev) => {
            const coreMeta = {
              dot: {
                label: 'DOT-CORE',
                heartClass: 'text-sky-400 fill-sky-400',
                hoverBorder: 'hover:border-sky-200',
              },
              angel: {
                label: 'ANGELCORE',
                heartClass: 'text-slate-400 fill-white',
                hoverBorder: 'hover:border-purple-200',
              },
              ballet: {
                label: 'BALLETCORE',
                heartClass: 'text-pink-400 fill-pink-400',
                hoverBorder: 'hover:border-pink-200',
              },
            }[rev.core];

            return (
              <div
                key={rev.id}
                className={`glass-panel p-4 sm:p-6 rounded-2xl border border-white flex flex-col justify-between space-y-3 sm:space-y-4 ${coreMeta.hoverBorder} transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div className="flex text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{rev.date}</span>
                  </div>

                  <p className="text-[11.5px] sm:text-xs text-slate-700 leading-[1.65]">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-2.5 sm:pt-3 border-t border-slate-900/10 flex items-center justify-between text-[11px]">
                  <div>
                    <div className="font-bold text-slate-900 flex items-center gap-1">
                      <span>{rev.userName}</span>
                      <CheckCircle className="w-3 h-3 text-emerald-500 inline" />
                    </div>
                    <div className="text-slate-500 text-[10px]">{rev.device} 구매</div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 font-mono inline-flex items-center gap-1">
                    <Heart className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${coreMeta.heartClass}`} />
                    <span>{coreMeta.label}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
