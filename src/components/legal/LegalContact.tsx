import Link from 'next/link';
import { site } from '@/config/site';

interface LegalContactProps {
  /** Lowercase language prefix, e.g. 'fi' */
  langPrefix: string;
}

// Company identification block for the privacy, terms and cookie pages.
// Renders only details that are set in src/config/site.ts.
export function LegalContact({ langPrefix }: LegalContactProps) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <p><strong>{site.name}</strong></p>
      {site.businessId && <p><strong>Business ID (Y-tunnus):</strong> {site.businessId}</p>}
      <p><strong>Address:</strong> {site.address}, Finland</p>
      {site.email ? (
        <p><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></p>
      ) : (
        <p>
          <strong>Contact:</strong> <Link href={`/${langPrefix}/yhteystiedot`}>contact form</Link>
        </p>
      )}
      {site.phone && <p><strong>Phone:</strong> {site.phone}</p>}
    </div>
  );
}
