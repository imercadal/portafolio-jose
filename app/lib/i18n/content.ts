import type { Project } from '../types/project';
import type { Locale } from './config';
import { projects } from '../../data/directedProjects';
import { producedProjects } from '../../data/producedProjects';

/*
 * Spanish versions of the film data. The English source stays in app/data/*.ts;
 * anything missing here falls back to English. Draft pending José's review.
 * Festival names are proper names and are not translated.
 */

const loglinesEs: Record<string, string> = {
    fervor: 'Tomás, un adolescente gay de un pequeño pueblo costero de Chile, vive soñando despierto al ritmo de la música pop. Un día de verano vuelve a ver a Benjamín, el chico que le gusta, y alentado por su música se lanza a la aventura del primer amor, enfrentando sus miedos y arriesgándose a dejar el refugio seguro de su mundo musical y colorido.',
    offside: 'Un padre latino intenta endurecer a su hijo sensible y delicado.',
    bronces: 'Un retrato del escultor chileno Mario Irarrázabal mientras se prepara para exponer su obra en el Parque de las Esculturas de Santiago.',
    'entre-tormentas': 'Después de que un huracán arrasara su pueblo natal, un hombre en duelo irrumpe en un cementerio clausurado para rescatar los restos perdidos de su hermano y darle una sepultura digna.',
    babysteps: 'Una excéntrica artista desempleada de 35 años que vive en Nueva York está decidida a ser madre mientras intenta llegar a fin de mes.',
    'weona-loca': 'Tras ser suspendida por el director del colegio, Camila, una estudiante explosiva, convence a sus compañeros de sumarse a una protesta estudiantil pacífica. Cuando nadie llega a la protesta, Camila lleva a sus amigos a colarse en el colegio y a entrar a la fuerza a la oficina del director. Las cosas escalan rápidamente hasta un callejón sin salida y Camila se enfrenta a una decisión: rendirse o seguir adelante.',
};

const rolesEs: Record<string, string> = {
    'Written & Directed by': 'Escrito y dirigido por',
    'Directed & Produced by': 'Dirigido y producido por',
    'Directed by': 'Dirigido por',
    'Written by': 'Escrito por',
    'Produced by': 'Producido por',
    'Cinematography by': 'Dirección de fotografía',
    'Edited by': 'Montaje',
    'Music by': 'Música',
    'Sound Mix by': 'Mezcla de sonido',
    Director: 'Dirección',
    'Writer/Director': 'Guion y dirección',
    Producer: 'Producción',
    Cinematographer: 'Dirección de fotografía',
    Editor: 'Montaje',
    'Production Designer': 'Dirección de arte',
    'Sound Designer': 'Diseño sonoro',
    Colorist: 'Colorista',
    'Production Company': 'Casa productora',
};

const highlightsEs: Record<string, string> = {
    'World Premiere': 'Estreno mundial',
    'Grand Jury Prize': 'Gran Premio del Jurado',
    'Special Mention of the Jury': 'Mención especial del jurado',
    'Special Mention': 'Mención especial',
    'Wasserman King Award for Best Directing': 'Premio Wasserman King a la mejor dirección',
};

const countriesEs: Record<string, string> = {
    'Chile-USA': 'Chile-EE. UU.',
    USA: 'EE. UU.',
};

const languagesEs: Record<string, string> = {
    Spanish: 'Español',
    English: 'Inglés',
};

const tr = (map: Record<string, string>, value: string) => map[value] ?? value;

/** `&` in names ("A & B") reads as "y" in Spanish. */
const namesEs = (name: string) => name.replace(/ & /g, ' y ');

function localizeProject(project: Project, lang: Locale): Project {
    if (lang === 'en') return project;
    const credit = (c: { role: string; name: string }) => ({ role: tr(rolesEs, c.role), name: namesEs(c.name) });
    return {
        ...project,
        logline: loglinesEs[project.slug] ?? project.logline,
        country: tr(countriesEs, project.country),
        language: tr(languagesEs, project.language),
        crew: project.crew.map(credit),
        producerCredits: project.producerCredits?.map(credit),
        cast: project.cast.map((c) => ({ ...c, role: c.role.replace(/^as /, 'como ') })),
        festivals: project.festivals?.map((f) => ({ ...f, highlight: tr(highlightsEs, f.highlight) })),
    };
}

export function getDirectedProjects(lang: Locale): Project[] {
    return projects.map((p) => localizeProject(p, lang));
}

export function getProducedProjects(lang: Locale): Project[] {
    return producedProjects.map((p) => localizeProject(p, lang));
}
