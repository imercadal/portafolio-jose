'use client';

import { usePathname } from 'next/navigation';
import { getDictionary } from '../lib/i18n/dictionaries';

// not-found pages don't receive params, so the language comes from the browser URL.
export default function NotFoundPage() {
  const pathname = usePathname();
  const lang = pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
  const t = getDictionary(lang).notFound;
  return (
    <div className="container mx-auto p-8 flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold mb-4">{t.title}</h1>
      <p className="text-gray-600">{t.body}</p>
    </div>
  );
}
