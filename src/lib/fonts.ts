import {
  Space_Grotesk,
  Work_Sans,
  Fraunces,
  Source_Serif_4,
  JetBrains_Mono,
  IBM_Plex_Sans,
  Fredoka,
  Nunito_Sans,
  Bebas_Neue,
  Libre_Franklin,
  Newsreader,
  Karla,
} from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-grotesk-display",
});
const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-grotesk-body",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-editorial-display",
});
const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-editorial-body",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-technical-display",
});
const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-technical-body",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-friendly-display",
});
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-friendly-body",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bold-display",
});
const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-bold-body",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-humanist-display",
});
const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-humanist-body",
});

export const FONT_PAIRING_IDS = [
  "grotesk",
  "editorial",
  "technical",
  "friendly",
  "bold",
  "humanist",
] as const;

export type FontPairingId = (typeof FONT_PAIRING_IDS)[number];

export const FONT_PAIRING_VARS: Record<
  FontPairingId,
  { display: string; body: string }
> = {
  grotesk: { display: "var(--font-grotesk-display)", body: "var(--font-grotesk-body)" },
  editorial: { display: "var(--font-editorial-display)", body: "var(--font-editorial-body)" },
  technical: { display: "var(--font-technical-display)", body: "var(--font-technical-body)" },
  friendly: { display: "var(--font-friendly-display)", body: "var(--font-friendly-body)" },
  bold: { display: "var(--font-bold-display)", body: "var(--font-bold-body)" },
  humanist: { display: "var(--font-humanist-display)", body: "var(--font-humanist-body)" },
};

export const FONT_VARIABLE_CLASSNAME = [
  spaceGrotesk.variable,
  workSans.variable,
  fraunces.variable,
  sourceSerif4.variable,
  jetBrainsMono.variable,
  ibmPlexSans.variable,
  fredoka.variable,
  nunitoSans.variable,
  bebasNeue.variable,
  libreFranklin.variable,
  newsreader.variable,
  karla.variable,
].join(" ");
