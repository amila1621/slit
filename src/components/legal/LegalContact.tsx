import Link from 'next/link';
import { site } from '@/config/site';
import { t } from '@/lib/i18n';
import type { Language } from '@/types/database';

interface LegalContactProps {
  language: Language;
}

// Company identification block for the privacy, terms and cookie pages.
// Renders only details that are set in src/config/site.ts.
export function LegalContact({ language }: LegalContactProps) {
  const langPrefix = language.toLowerCase();

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <p><strong>{site.name}</strong></p>
      {site.businessId && <p><strong>{t('legal.contact.business_id', language)}</strong> {site.businessId}</p>}
      <p><strong>{t('legal.contact.address', language)}</strong> {site.address}, {t('legal.contact.country', language)}</p>
      {site.email ? (
        <p><strong>{t('legal.contact.email', language)}</strong> <a href={`mailto:${site.email}`}>{site.email}</a></p>
      ) : (
        <p>
          <strong>{t('legal.contact.contact', language)}</strong>{' '}
          <Link href={`/${langPrefix}/yhteystiedot`}>{t('legal.contact.form', language)}</Link>
        </p>
      )}
      {site.phone && <p><strong>{t('legal.contact.phone', language)}</strong> {site.phone}</p>}
    </div>
  );
}
