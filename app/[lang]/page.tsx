import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBackground } from "../lib/types/PageBackground";
import Page from '../components/Page';
import { isLocale, localizedHref } from '../lib/i18n/config';
import { getDictionary } from '../lib/i18n/dictionaries';
import { getDirectedProjects } from '../lib/i18n/content';

const background: PageBackground = {
  type: "image",
  src: "/Fondo_WAQB.jpg",
};

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <Page background={background}>
      <div className="flex min-h-dvh items-end justify-start">
        <nav aria-label={t.nav.projects} className="px-10 pb-10 min-w-full">
          <ul>
            {getDirectedProjects(lang).map((project) => (
              <li key={project.id}>
                <Link
                  href={localizedHref(lang, `/director/${project.slug}`)}
                  className="block text-[15px] font-medium leading-[30px] lowercase text-white/50 hover:text-white transition-colors"
                >
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Page>
  );
};
