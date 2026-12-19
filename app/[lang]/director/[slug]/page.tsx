import { Project } from '../../../lib/types/project';
import { notFound } from 'next/navigation';
import ProjectDetails from '../../../components/project-details';
import { PageBackground } from "../../../lib/types/PageBackground";
import Page from '../../../components/Page';
import HeroContent from '../../../components/HeroContent';
import { isLocale, locales } from '../../../lib/i18n/config';
import { getDictionary } from '../../../lib/i18n/dictionaries';
import { getDirectedProjects } from '../../../lib/i18n/content';

type Params = { lang: string; slug: string };

export function generateStaticParams() {
  return locales.flatMap((lang) => getDirectedProjects(lang).map((p) => ({ lang, slug: p.slug })));
}

export default async function FilmDetailPage({ params }: { params: Promise<Params> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const projects = getDirectedProjects(lang);
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project: Project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  const background: PageBackground = {
    type: "image",
    src: project.mainImageDesktop,
    mobileSrc: project.mainImageMobile,
  };

  return (
    <>
      <Page background={background}>
        <div className="flex min-h-dvh items-end p-6 xs:p-10">
          <HeroContent
            title={project.title}
            year={project.year}
            country={project.country}
            language={project.language}
            duration={project.duration}
            logline={project.logline}
          />
        </div>
      </Page>
      <ProjectDetails
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
        lang={lang}
        t={getDictionary(lang).film}
      />
    </>
  );
}
