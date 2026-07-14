import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { FONT_PAIRING_IDS } from "@/lib/fonts";
import { LAYOUT_IDS, type LandingPageContent } from "@/lib/types";

const MAX_DESCRIPTION_LENGTH = 2000;

const SYSTEM_PROMPT = `You are a design lead and copywriter generating a single-page marketing landing page for a startup, based on a short description the founder gives you.

You must call the render_landing_page tool with the full content and design tokens for the page. Do not respond with plain text.

## Copy
Write real, specific copy grounded in what the startup actually does — never generic filler like "We help you succeed" or "The future of X". The headline should be the single most characteristic claim about this product. The three features should be concrete and distinct from each other, not three phrasings of the same idea.

## Design
Pick a font pairing and color palette that are intentional choices for THIS startup, not defaults you'd reuse for any brief. Avoid the generic AI-generated look unless the description specifically calls for it: a warm cream background with a high-contrast serif and a terracotta accent; a near-black background with a single neon-green or vermilion accent; or a broadsheet newspaper look with hairline rules and zero border-radius. If none of those genuinely fit the product, choose something else.

Font pairing options (pick the one whose personality matches the product):
- "grotesk": Space Grotesk + Work Sans — modern, geometric, startup/SaaS energy
- "editorial": Fraunces + Source Serif 4 — warm, literary, crafted
- "technical": JetBrains Mono + IBM Plex Sans — precise, developer-tool, technical
- "friendly": Fredoka + Nunito Sans — approachable, rounded, consumer/playful
- "bold": Bebas Neue + Libre Franklin — loud, condensed, high-energy/bold
- "humanist": Newsreader + Karla — calm, considered, trustworthy

Layout options (pick based on how the hero should feel):
- "centered": hero copy centered in a single column — calm, focused
- "split": hero copy on one side balanced by a visual accent panel — modern, product-forward
- "stacked-asymmetric": hero copy left-aligned and offset — editorial, confident

Palette: choose 6 hex colors (background, foreground, accent, accentForeground, muted, border) that are cohesive and give strong, accessible contrast between foreground/background and between accent/accentForeground (aim for at least WCAG AA-level contrast — don't pick a light accent with light accentForeground text on it).`;

const RENDER_LANDING_PAGE_TOOL: Anthropic.Tool = {
  name: "render_landing_page",
  description:
    "Render the generated marketing landing page with its copy and design tokens.",
  input_schema: {
    type: "object",
    additionalProperties: false,
    required: ["companyName", "design", "hero", "features", "cta"],
    properties: {
      companyName: {
        type: "string",
        description: "Short product or company name, used in the page header.",
      },
      design: {
        type: "object",
        additionalProperties: false,
        required: ["fontPairing", "layout", "palette"],
        properties: {
          fontPairing: { type: "string", enum: [...FONT_PAIRING_IDS] },
          layout: { type: "string", enum: [...LAYOUT_IDS] },
          palette: {
            type: "object",
            additionalProperties: false,
            required: [
              "background",
              "foreground",
              "accent",
              "accentForeground",
              "muted",
              "border",
            ],
            properties: {
              background: { type: "string", description: "Hex color, e.g. #1a2b3c" },
              foreground: { type: "string", description: "Hex color for body text" },
              accent: { type: "string", description: "Hex color for buttons/highlights" },
              accentForeground: {
                type: "string",
                description: "Hex color for text on top of the accent color",
              },
              muted: { type: "string", description: "Hex color for secondary surfaces" },
              border: { type: "string", description: "Hex color for hairlines/borders" },
            },
          },
        },
      },
      hero: {
        type: "object",
        additionalProperties: false,
        required: ["headline", "subheadline"],
        properties: {
          headline: { type: "string" },
          subheadline: { type: "string" },
        },
      },
      features: {
        type: "array",
        minItems: 3,
        maxItems: 3,
        items: {
          type: "object",
          additionalProperties: false,
          required: ["title", "description"],
          properties: {
            title: { type: "string" },
            description: { type: "string" },
          },
        },
      },
      cta: {
        type: "object",
        additionalProperties: false,
        required: ["headline", "buttonText"],
        properties: {
          headline: { type: "string" },
          buttonText: { type: "string" },
        },
      },
    },
  },
};

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing ANTHROPIC_API_KEY." },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const description =
    typeof body === "object" && body !== null && "description" in body
      ? (body as { description: unknown }).description
      : undefined;

  if (typeof description !== "string" || description.trim().length === 0) {
    return NextResponse.json(
      { error: "A startup description is required." },
      { status: 400 },
    );
  }

  if (description.length > MAX_DESCRIPTION_LENGTH) {
    return NextResponse.json(
      { error: `Description must be under ${MAX_DESCRIPTION_LENGTH} characters.` },
      { status: 400 },
    );
  }

  const client = new Anthropic({ apiKey });

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      output_config: { effort: "medium" },
      system: SYSTEM_PROMPT,
      tools: [RENDER_LANDING_PAGE_TOOL],
      tool_choice: { type: "tool", name: "render_landing_page" },
      messages: [{ role: "user", content: description }],
    });

    if (response.stop_reason === "refusal") {
      return NextResponse.json(
        { error: "The request was declined. Try rephrasing your description." },
        { status: 422 },
      );
    }

    const toolUse = response.content.find(
      (block): block is Anthropic.ToolUseBlock => block.type === "tool_use",
    );

    if (!toolUse) {
      return NextResponse.json(
        { error: "The model did not return a landing page." },
        { status: 502 },
      );
    }

    const content = toolUse.input as LandingPageContent;
    return NextResponse.json(content);
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      return NextResponse.json(
        { error: "Invalid Anthropic API key." },
        { status: 500 },
      );
    }
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { error: "Rate limited. Please try again in a moment." },
        { status: 429 },
      );
    }
    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `Claude API error: ${error.message}` },
        { status: 502 },
      );
    }
    return NextResponse.json(
      { error: "Something went wrong generating the landing page." },
      { status: 500 },
    );
  }
}
