import type { Locale } from './config';

// UI text for both languages. Spanish is a draft pending José's review (see MISSING_CONTENT.md).
const en = {
    meta: {
        title: 'José Manuel Vélez — Filmmaker',
        description: 'Portfolio of Chilean filmmaker José Manuel Vélez: director and producer.',
    },
    nav: {
        director: 'director',
        producer: 'producer',
        about: 'about',
        projects: 'Projects',
        main: 'Main navigation',
        mobile: 'Mobile navigation',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        backToMenu: 'Back to main menu',
        logoAlt: 'José Manuel Vélez — filmmaker logo',
        /** Mobile menu: name of the *other* language. */
        switchTo: 'español',
        eng: 'eng',
        esp: 'esp',
    },
    film: {
        festivals: 'Festivals & Recognitions',
        previous: 'previous',
        next: 'next',
        still: 'still',
        previousStill: 'Previous still',
        nextStill: 'Next still',
        closeLightbox: 'Close lightbox',
    },
    about: {
        photoAlt: 'José Manuel Vélez',
        bio: [
            'José Manuel is a filmmaker and designer from Chile, with more than 15 years of experience. In that time, he has gone from designing title sequences, to writing and directing award winning films. He worked in Chile for 10 years before moving to New York City, where he worked in various independent film projects and later obtained his MFA in film at NYU. Now, back in Chile, he works as a writer, producer and director.',
            'His upbringing in a conservative and religious post-dictatorship country permeated the stories he tells: stories about queerness, shame, and the search for connection, framed with elements of magical realism. His debut short film, Fervor, received the Grand Jury Prize at NewFest and screened in festivals around the world, from Australia to India, Europe and the US.',
            'His next project, Travis, was supported with a mentorship with the Independent Spirit Award nominee filmmaker Isabel Sandoval. His latest short, Within a Quiet Body, recently premiered at NewFest. He is currently developing 2 feature films: About Lucas and Mountain Fever.',
        ],
        email: 'Email',
        downloadResume: 'Download resume',
    },
    footer: {
        credits: 'Designed by José Manuel Vélez / Developed by Irene Mercadal',
    },
    notFound: {
        title: 'Not Found',
        body: 'The page you are looking for does not exist.',
    },
};

export type Dictionary = typeof en;

const es: Dictionary = {
    meta: {
        title: 'José Manuel Vélez — Cineasta',
        description: 'Portafolio del cineasta chileno José Manuel Vélez: director y productor.',
    },
    nav: {
        director: 'director',
        producer: 'productor',
        about: 'sobre mí',
        projects: 'Proyectos',
        main: 'Navegación principal',
        mobile: 'Navegación móvil',
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
        backToMenu: 'Volver al menú principal',
        logoAlt: 'José Manuel Vélez — logo de cineasta',
        switchTo: 'english',
        eng: 'eng',
        esp: 'esp',
    },
    film: {
        festivals: 'Festivales y reconocimientos',
        previous: 'anterior',
        next: 'siguiente',
        still: 'fotograma',
        previousStill: 'Fotograma anterior',
        nextStill: 'Fotograma siguiente',
        closeLightbox: 'Cerrar galería',
    },
    about: {
        photoAlt: 'José Manuel Vélez',
        bio: [
            'José Manuel es un cineasta y diseñador chileno, con más de 15 años de experiencia. En ese tiempo ha pasado de diseñar secuencias de títulos a escribir y dirigir películas premiadas. Trabajó en Chile durante 10 años antes de mudarse a Nueva York, donde participó en diversos proyectos de cine independiente y luego obtuvo su MFA en cine en NYU. Hoy, de vuelta en Chile, trabaja como guionista, productor y director.',
            'Haber crecido en un país conservador, religioso y de posdictadura impregnó las historias que cuenta: historias sobre lo queer, la vergüenza y la búsqueda de conexión, enmarcadas con elementos de realismo mágico. Su ópera prima en cortometraje, Fervor, recibió el Gran Premio del Jurado en NewFest y se exhibió en festivales de todo el mundo, desde Australia hasta India, Europa y Estados Unidos.',
            'Su siguiente proyecto, Travis, contó con una mentoría de la cineasta Isabel Sandoval, nominada al Independent Spirit Award. Su cortometraje más reciente, Within a Quiet Body, se estrenó hace poco en NewFest. Actualmente desarrolla 2 largometrajes: About Lucas y Mountain Fever.',
        ],
        email: 'Correo',
        downloadResume: 'Descargar currículum',
    },
    footer: {
        credits: 'Diseñado por José Manuel Vélez / Desarrollado por Irene Mercadal',
    },
    notFound: {
        title: 'Página no encontrada',
        body: 'La página que buscas no existe.',
    },
};

const dictionaries: Record<Locale, Dictionary> = { en, es };

export function getDictionary(lang: Locale): Dictionary {
    return dictionaries[lang];
}
