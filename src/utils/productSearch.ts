import { Product } from '../types';

const CORE_SEARCH_ALIASES: Record<Product['core'], string> = {
  dot: 'dot dot-core 도트 도트코어 땡땡이 픽셀',
  angel: 'angel angelcore 엔젤 엔젤코어 천사 요정',
  ballet: 'ballet balletcore 발레 발레코어 리본',
};

const CATEGORY_SEARCH_ALIASES: Record<Product['category'], string> = {
  cases: 'cases 폰케이스 아이폰케이스 갤럭시케이스 케이스',
  straps: 'straps 스트랩 유선이어폰 이어폰 비즈',
  airpods: 'airpods 에어팟 버즈 케이스',
  magsafe: 'magsafe 맥세이프 카드지갑 스마트톡 그립톡',
};

export function matchesProductSearch(item: Product, query: string): boolean {
  const trimmed = query.toLowerCase().trim();
  if (!trimmed) return true;

  const tokens = trimmed.split(/\s+/).filter(Boolean);

  const searchableText = [
    item.name,
    item.koreanName,
    item.description,
    item.source || '',
    CORE_SEARCH_ALIASES[item.core],
    CATEGORY_SEARCH_ALIASES[item.category],
    item.features.join(' '),
    item.colors.map((c) => c.name).join(' '),
    item.caseTypes?.map((t) => t.name).join(' ') || '',
    item.supportedModels.join(' '),
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every((token) => searchableText.includes(token));
}
