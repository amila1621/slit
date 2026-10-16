import type { Language } from '@/types/database';

// Localizes the English price/timeline strings stored in src/data/servicePackages.ts,
// e.g. '€2,500 - €4,500' -> '2 500–4 500 €' (fi) and '3-4 weeks' -> '3–4 viikkoa' (fi).

const words = {
  FI: { weeks: 'viikkoa', month: 'kk', ongoing: 'Jatkuva', agreed: 'Sovitaan erikseen', quote: 'Tarjouksen mukaan' },
  EN: { weeks: 'weeks', month: 'month', ongoing: 'Ongoing', agreed: 'Agreed per project', quote: 'Quote on request' },
  SV: { weeks: 'veckor', month: 'mån', ongoing: 'Löpande', agreed: 'Enligt överenskommelse', quote: 'Enligt offert' },
} as const;

const ongoingPurpose: Record<string, Record<Language, string>> = {
  'for maintenance': { FI: 'ylläpito', EN: 'for maintenance', SV: 'för underhåll' },
  'for management': { FI: 'jatkuva hoito', EN: 'for management', SV: 'för löpande skötsel' },
  'for full management': { FI: 'kokonaisvaltainen hoito', EN: 'for full management', SV: 'för helhetsansvar' },
};

function formatAmount(amount: string, language: Language): string {
  const value = Number(amount.replace(/,/g, ''));
  if (language === 'EN') return `€${value.toLocaleString('en-GB')}`;
  // Finnish and Swedish use a (non-breaking) space as thousands separator and put € last.
  return value.toLocaleString('fi-FI').replace(/\s/g, ' ');
}

/** '€2,500 - €4,500', '€300 - €600/month', '€25,000 - €50,000+', '€200-400/month ...' */
function formatMoneyRange(text: string, language: Language): string {
  const match = text.match(/^€?([\d,]+)\s*-\s*€?([\d,]+)(\+)?(\/month)?/);
  if (!match) return text;
  const [, from, to, plus = '', monthly] = match;
  const suffix = monthly ? `/${words[language].month}` : '';
  if (language === 'EN') {
    return `${formatAmount(from, language)}–${formatAmount(to, language)}${plus}${suffix}`;
  }
  return `${formatAmount(from, language)}–${formatAmount(to, language)}${plus} €${suffix}`;
}

export function formatInvestment(investment: string, language: Language): string {
  if (investment === 'Quote on request') return words[language].quote;
  return formatMoneyRange(investment, language);
}

export function formatTimeline(timeline: string, language: Language): string {
  if (timeline === 'Ongoing') return words[language].ongoing;
  if (timeline === 'Agreed per project') return words[language].agreed;
  const match = timeline.match(/^(\d+)-(\d+)(\+)? weeks$/);
  if (!match) return timeline;
  const [, from, to, plus = ''] = match;
  return `${from}–${to}${plus} ${words[language].weeks}`;
}

export function formatOngoingOption(option: string, language: Language): string {
  const purposeKey = Object.keys(ongoingPurpose).find((key) => option.endsWith(key));
  const money = formatMoneyRange(option.replace(/^€(\d[\d,]*)-/, '€$1 - €'), language);
  return purposeKey ? `${money} ${ongoingPurpose[purposeKey][language]}` : money;
}

/** Starting price for the services overview, e.g. 'alkaen 2 500 €' / 'from €2,500'. */
export function formatStartingPrice(amount: number, language: Language): string {
  const formatted = language === 'EN' ? `€${amount.toLocaleString('en-GB')}` : `${formatAmount(String(amount), language)} €`;
  return { FI: `alkaen ${formatted}`, EN: `from ${formatted}`, SV: `från ${formatted}` }[language];
}
