import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Rubik, Rubik_Mono_One } from "next/font/google";
import "../globals.css";
import Header from '../components/Header';
import Footer from "../components/Footer";
import { isLocale, locales } from "../lib/i18n/config";
import { getDictionary } from "../lib/i18n/dictionaries";
import { getDirectedProjects } from "../lib/i18n/content";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

const rubikMono = Rubik_Mono_One({
  variable: "--font-rubik-mono",
  weight: "400",
  subsets: ["latin"]
})

type Params = { lang: string };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
  };
}

export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<Params> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const films = getDirectedProjects(lang).map(({ id, slug, title }) => ({ id, slug, title }));

  return (
    <html lang={lang}>
      <body className={`${rubik.variable} ${rubikMono.variable} antialiased flex flex-col min-h-dvh`}>
          <Header lang={lang} t={t.nav} films={films} />
          <main className="flex-1">{children}</main>
          <Footer credits={t.footer.credits} />
      </body>
    </html>
  );
}

/**
 *
  pt-28 sm:pt-32
 */
