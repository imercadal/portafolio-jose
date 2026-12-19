export interface Project {
    id?: number;
    title: string;
    slug: string;
    category?: string;
    year: number;
    duration?: number;
    country: string;
    language: string;
    logline: string;
    crew: Array<{ role: string, name: string }>;
    /** Short credit list shown on the Producer page (full crew stays in `crew`). */
    producerCredits?: Array<{ role: string, name: string }>;
    cast: Array<{ role: string, name: string }>;
    festivals?: Array<{ festival: string, highlight: string}>;
    mainImageDesktop: string;
    mainImageMobile?: string;
    poster?: string;
    stills?: string[];
    linkToTrailer?: string;
    embedLinkTrailer?: string;
}