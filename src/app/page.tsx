import { redirect } from 'next/navigation';
import { defaultLanguage } from '@/lib/i18n';

export default function RootPage() {
  // Redirect to default language
  redirect(`/${defaultLanguage.toLowerCase()}`);
}
