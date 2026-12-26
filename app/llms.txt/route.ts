// /llms.txt: a plain-text summary of who Facundo Franco is, for AI search and
// answer engines (llmstxt.org). Built from the same constants as the site, so
// it never drifts from the pages. Only facts the site itself states.
import { appearances } from "@/lib/media";
import { AGENT_OPERATOR_SOCIALS, AGENT_OPERATOR_TAGLINE, AGENT_OPERATOR_THESIS_URL, AGENT_OPERATOR_URL, BIO, EMAIL, FACEBOOK_URL, GITHUB_URL, KYRON_URL, ROLE, SELLA_REPO, SELLA_URL, SCOUTHALO_ABOUT, SCOUTHALO_LINKEDIN, SCOUTHALO_URL, SCOUTHALO_WHAT, SITE, SOCIALS, TIKTOK_URL } from "@/lib/site";

export const dynamic = "force-static";

const PAGES = [
  ["Home", "/", "Who Facundo Franco is, what he is building, and how to get in touch."],
  ["About", "/about", "His path from Punta del Este, Uruguay, through university, years of experiments and e-commerce operations, to building ScoutHalo full-time."],
  ["Building ScoutHalo", "/building-scouthalo", "The founder story: how a note in his phone became ScoutNYC, and then ScoutHalo."],
  ["Engineering & Product", "/engineering", "The products he builds: ScoutHalo, his company, with its search, evidence and geospatial systems, architecture and engineering figures; KYRON ONE; Sella; his AI-native engineering approach; and Agent Operator, his research and education initiative."],
  ["Now", "/now", "Current focus: preparing to raise ScoutHalo's first round, building a founding team, improving the product, and finding paying customers."],
  ["Media", "/media", "Talks, interviews, TV and press, and the topics he speaks about."],
  ["TV interview (2026)", "/media/tv-interview-2026", "A short excerpt from his interview on Hasta el Hueso (Canal 2, Uruguay, 2026), on artificial intelligence, entrepreneurship, discipline and the journey behind ScoutHalo, with links to the full interview on YouTube (in Spanish)."],
  ["Press kit", "/about#press", "Bio in the third person, photos, and the ScoutHalo logo."],
] as const;

export function GET() {
  const body = `# Facundo Franco

> ${SITE.description}

- Role: ${ROLE}
- ScoutHalo: ${SCOUTHALO_WHAT}. The idea dates from October 2025; the first version, ScoutNYC, was built in March 2026 and became ScoutHalo in May 2026. Focused development ran from about April to September 2026 (about five months), reaching its first functioning version around August–September 2026; it continues to evolve. ScoutHalo, Inc. is a Delaware corporation, incorporated in September 2026.
- Sella: his first AI product, an AI sales assistant prototype for e-commerce, built between March and June 2026 (${SELLA_URL}; notes: ${SELLA_REPO}). It did not reach paying customers.
- KYRON ONE: an independent product, separate from ScoutHalo: an emerging private predictive intelligence platform. Access is by invitation, and forecasting is experimental (${KYRON_URL}).
- Agent Operator: "${AGENT_OPERATOR_TAGLINE}" His independent research and education initiative on AI-native engineering, agent orchestration and human accountability, separate from ScoutHalo and grounded in building it (${AGENT_OPERATOR_URL}). Three pillars: research, methodology and education; education is a future direction, with no courses or programs today. Its first publication is his thesis, "The model is a commodity. The operator is not.", 12 December 2026 (${AGENT_OPERATOR_THESIS_URL}).
- Path: self-taught software development, 2022–2024; AI exploration and the ScoutHalo idea, 2025; Sella, his first AI product, 2026; ScoutHalo, his company and current focus.
- From: Born in Montevideo, grew up in Punta del Este, Uruguay
- Location: Currently based in Uruguay. Next stop: San Francisco.
- Website: ${SITE.url}/

## Bio

${BIO}

## Appearances

${appearances("en").map((a) => `- ${a.outlet}, ${a.date}: ${a.title.replace(/\.$/, "")} (${a.format}). ${SITE.url}/media#${a.id}`).join("\n")}

## Pages

${PAGES.map(([name, path, text]) => `- [${name}](${SITE.url}${path}): ${text}`).join("\n")}

## Español

The whole site is also available in Spanish under ${SITE.url}/es (for example ${SITE.url}/es/about).

## Profiles

${SOCIALS.map((s) => `- [${s.label}](${s.href})`).join("\n")}
- [GitHub](${GITHUB_URL})
- [TikTok](${TIKTOK_URL})
- [Facebook](${FACEBOOK_URL})
- [ScoutHalo](${SCOUTHALO_URL}/)
- [ScoutHalo on LinkedIn](${SCOUTHALO_LINKEDIN})
- [ScoutHalo on X](https://x.com/scouthalo_ai)
- [About ScoutHalo and its founder](${SCOUTHALO_ABOUT})
- [Agent Operator, his research and education initiative](${AGENT_OPERATOR_URL})
${AGENT_OPERATOR_SOCIALS.map((s) => `- [Agent Operator on ${s.label}](${s.href})`).join("\n")}

## Contact

- Email: ${EMAIL}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
