import { notFound } from 'next/navigation';
import { Project } from '../../lib/types/project';
import StillsCarousel from '../../components/StillsCarousel';
import { isLocale } from '../../lib/i18n/config';
import { getDictionary, Dictionary } from '../../lib/i18n/dictionaries';
import { getProducedProjects } from '../../lib/i18n/content';

function ProducedFilm({ project, priority, t }: { project: Project; priority: boolean; t: Dictionary['film'] }) {
  const credits = project.producerCredits ?? project.crew;
  const highlights = project.festivals?.filter((f) => f.highlight) ?? [];
  const stills = project.stills?.length ? project.stills : [project.mainImageDesktop];

  return (
    <section className="flex flex-col xl:flex-row">
      <StillsCarousel
        stills={stills}
        title={project.title}
        labels={{ still: t.still, previous: t.previousStill, next: t.nextStill }}
        priority={priority}
        sizes="(min-width: 1280px) calc(100vw - 500px), 100vw"
        className="h-[260px] xs:h-[430px] xl:h-[600px] xl:flex-1 xl:order-2"
      />

      <div className="px-6 py-8 xs:p-10 xl:w-[500px] xl:h-[600px] xl:pr-5 xl:flex xl:flex-col xl:justify-end">
        <div className="flex flex-col gap-[30px] xs:flex-row xs:gap-5 xl:flex-col xl:gap-[30px]">
          {/* Info */}
          <div className="xs:flex-1">
            <h1 className="leading-[23px] tracking-[0.5px]">{project.title}</h1>
            <p className="body-text">{project.year}, {project.country}</p>
            <p className="body-text italic mt-[23px]">{project.logline}</p>
          </div>

          {/* Credits + festival highlights */}
          <div className="flex flex-col gap-[23px] xs:flex-1 xl:gap-[30px]">
            <div>
              {credits.map((c) => (
                <p key={c.role} className="body-text">
                  <span className="font-medium">{c.role}</span> {c.name}
                </p>
              ))}
            </div>
            {highlights.length > 0 && (
              <div>
                {highlights.map((f) => (
                  <p key={f.festival} className="body-text">
                    <span className="font-medium">{f.festival}</span> - {f.highlight}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function ProducerPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).film;

  return (
    // Mobile header isn't overlaid on the first film (101px buffer in Figma); tablet/desktop it is.
    <div className="flex flex-col gap-10 xl:gap-5 pt-[101px] xs:pt-0">
      {getProducedProjects(lang).map((project, i) => (
        <ProducedFilm key={project.slug} project={project} priority={i === 0} t={t} />
      ))}
    </div>
  );
}
