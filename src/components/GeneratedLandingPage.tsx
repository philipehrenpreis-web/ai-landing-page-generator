import { FONT_PAIRING_VARS } from "@/lib/fonts";
import type { LandingPageContent } from "@/lib/types";
import type { CSSProperties } from "react";

export default function GeneratedLandingPage({
  content,
}: {
  content: LandingPageContent;
}) {
  const fonts = FONT_PAIRING_VARS[content.design.fontPairing];
  const { palette, layout } = content.design;

  const style = {
    "--lp-bg": palette.background,
    "--lp-fg": palette.foreground,
    "--lp-accent": palette.accent,
    "--lp-accent-fg": palette.accentForeground,
    "--lp-muted": palette.muted,
    "--lp-border": palette.border,
    "--lp-font-display": fonts.display,
    "--lp-font-body": fonts.body,
  } as CSSProperties;

  return (
    <div
      style={style}
      className="w-full rounded-2xl border border-[var(--lp-border)] overflow-hidden"
    >
      <div
        className="bg-[var(--lp-bg)] text-[var(--lp-fg)]"
        style={{ fontFamily: "var(--lp-font-body)" }}
      >
        <header className="flex items-center justify-between px-6 py-5 sm:px-10 border-b border-[var(--lp-border)]">
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: "var(--lp-font-display)" }}
          >
            {content.companyName}
          </span>
          <a
            href="#cta"
            className="rounded-full px-4 py-2 text-sm font-medium bg-[var(--lp-accent)] text-[var(--lp-accent-fg)] transition-opacity hover:opacity-90"
          >
            {content.cta.buttonText}
          </a>
        </header>

        <Hero content={content} layout={layout} />

        <section className="px-6 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
            {content.features.map((feature, i) => (
              <div
                key={i}
                className="rounded-xl border border-[var(--lp-border)] bg-[var(--lp-muted)]/40 p-6"
              >
                <div
                  aria-hidden
                  className="mb-4 h-8 w-8 rounded-full bg-[var(--lp-accent)]"
                />
                <h3
                  className="mb-2 text-lg font-semibold"
                  style={{ fontFamily: "var(--lp-font-display)" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-80">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="cta"
          className="border-t border-[var(--lp-border)] px-6 py-16 text-center sm:px-10 sm:py-24"
        >
          <h2
            className="mx-auto max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ fontFamily: "var(--lp-font-display)" }}
          >
            {content.cta.headline}
          </h2>
          <button
            type="button"
            className="mt-8 rounded-full px-6 py-3 text-sm font-medium bg-[var(--lp-accent)] text-[var(--lp-accent-fg)] transition-opacity hover:opacity-90"
          >
            {content.cta.buttonText}
          </button>
        </section>
      </div>
    </div>
  );
}

function Hero({
  content,
  layout,
}: {
  content: LandingPageContent;
  layout: LandingPageContent["design"]["layout"];
}) {
  if (layout === "split") {
    return (
      <section className="grid gap-10 px-6 py-16 sm:grid-cols-2 sm:items-center sm:px-10 sm:py-28">
        <div>
          <h1
            className="text-4xl font-semibold tracking-tight sm:text-5xl"
            style={{ fontFamily: "var(--lp-font-display)" }}
          >
            {content.hero.headline}
          </h1>
          <p className="mt-6 max-w-md text-lg opacity-80">
            {content.hero.subheadline}
          </p>
          <a
            href="#cta"
            className="mt-8 inline-block rounded-full px-6 py-3 text-sm font-medium bg-[var(--lp-accent)] text-[var(--lp-accent-fg)] transition-opacity hover:opacity-90"
          >
            {content.cta.buttonText}
          </a>
        </div>
        <div
          aria-hidden
          className="h-56 rounded-2xl sm:h-full"
          style={{
            background: `radial-gradient(circle at 30% 30%, var(--lp-accent), transparent 60%), var(--lp-muted)`,
          }}
        />
      </section>
    );
  }

  if (layout === "stacked-asymmetric") {
    return (
      <section className="px-6 py-16 sm:px-10 sm:py-28">
        <div className="max-w-3xl">
          <h1
            className="text-4xl font-semibold tracking-tight sm:text-6xl"
            style={{ fontFamily: "var(--lp-font-display)" }}
          >
            {content.hero.headline}
          </h1>
          <p className="mt-6 max-w-lg text-lg opacity-80 sm:ml-16">
            {content.hero.subheadline}
          </p>
          <a
            href="#cta"
            className="mt-8 ml-0 inline-block rounded-full px-6 py-3 text-sm font-medium bg-[var(--lp-accent)] text-[var(--lp-accent-fg)] transition-opacity hover:opacity-90 sm:ml-16"
          >
            {content.cta.buttonText}
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-16 text-center sm:px-10 sm:py-28">
      <h1
        className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl"
        style={{ fontFamily: "var(--lp-font-display)" }}
      >
        {content.hero.headline}
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg opacity-80">
        {content.hero.subheadline}
      </p>
      <a
        href="#cta"
        className="mt-8 inline-block rounded-full px-6 py-3 text-sm font-medium bg-[var(--lp-accent)] text-[var(--lp-accent-fg)] transition-opacity hover:opacity-90"
      >
        {content.cta.buttonText}
      </a>
    </section>
  );
}
