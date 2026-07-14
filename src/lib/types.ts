import type { FontPairingId } from "@/lib/fonts";

export const LAYOUT_IDS = ["centered", "split", "stacked-asymmetric"] as const;
export type LayoutId = (typeof LAYOUT_IDS)[number];

export interface LandingPageContent {
  companyName: string;
  design: {
    fontPairing: FontPairingId;
    layout: LayoutId;
    palette: {
      background: string;
      foreground: string;
      accent: string;
      accentForeground: string;
      muted: string;
      border: string;
    };
  };
  hero: {
    headline: string;
    subheadline: string;
  };
  features: [Feature, Feature, Feature];
  cta: {
    headline: string;
    buttonText: string;
  };
}

export interface Feature {
  title: string;
  description: string;
}
