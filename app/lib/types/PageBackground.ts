export type PageBackground =
  | { type: "image"; src: string; mobileSrc?: string }
  | { type: "video"; src: string }
  | null;