// /llms.txt: a plain-text summary of who Facundo Franco is, for AI search and
// answer engines (llmstxt.org). Built from the same constants as the site, so
// it never drifts from the pages. Only facts the site itself states.
import { EMAIL, ROLE, SCOUTHALO_LINKEDIN, SCOUTHALO_URL, SCOUTHALO_WHAT, SITE, SOCIALS } from "@/lib/site";

export const dynamic = "force-static";

const PAGES = [
  ["Home", "/", "Who Facundo Franco is, what he is building, and how to get in touch."],
  ["About", "/about", "His path from Punta del Este, Uruguay, through university, years of experiments and e-commerce operations, to building ScoutHalo full-time."],
  ["Building ScoutHalo", "/building-scouthalo", "The founder story: how a note in his phone became ScoutNYC, and then ScoutHalo."],
  ["Now", "/now", "Current focus: preparing to raise ScoutHalo's first round, building a founding team, improving the product, and finding paying customers."],
  ["Talks", "/talks", "His first public talk, a DataCamp webinar on becoming an AI agent operator."],
] as const;

export function GET() {
  const body = `# Facundo Franco

> ${SITE.description}

- Role: ${ROLE}
- ScoutHalo: ${SCOUTHALO_WHAT}. ScoutHalo, Inc. is a Delaware corporation, incorporated in September 2026.
- From: Born in Montevideo, grew up in Punta del Este, Uruguay
- Location: Currently based in Uruguay. Next stop: San Francisco.
- Website: ${SITE.url}/

## Pages

${PAGES.map(([name, path, text]) => `- [${name}](${SITE.url}${path}): ${text}`).join("\n")}

## Profiles

${SOCIALS.map((s) => `- [${s.label}](${s.href})`).join("\n")}
- [ScoutHalo](${SCOUTHALO_URL}/)
- [ScoutHalo on LinkedIn](${SCOUTHALO_LINKEDIN})

## Contact

- Email: ${EMAIL}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
