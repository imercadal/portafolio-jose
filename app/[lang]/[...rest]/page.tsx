import { notFound } from 'next/navigation';

// Catches unknown URLs inside a language so they get the localized not-found page with header and footer.
export default function CatchAll() {
  notFound();
}
