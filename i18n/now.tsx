// /now copy, English and Spanish. Plain facts; update with NOW_UPDATED in
// lib/site.ts, and never round up.
import type { ReactNode } from "react";
import Link from "next/link";
import { href, type Localized } from "@/lib/i18n";

type Priority = { id: "building" | "customers" | "raising" | "team" | "location"; index: string; title: string; body: ReactNode };

export type NowCopy = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  intro: string;
  indexLabel: string;
  statusLabel: string;
  status: { term: string; value: string }[];
  // Areas where the first people would own the most. Not open positions: no
  // start date or funding is implied until both are confirmed.
  roles: { title: string; focus: string }[];
  roleTerms: { where: [string, string]; status: [string, string] };
  /** After the roles, before the email address. */
  teamAfter: ReactNode;
  priorities: Priority[];
  next: { eyebrow: string; title: string; text: string; contact: string; try: string };
};

const en: NowCopy = {
  meta: {
    title: "Now | Facundo Franco",
    description:
      "Facundo Franco's current focus: improving ScoutHalo, finding its first paying customers, preparing to raise its first round, and building a founding team. Currently based in Uruguay. Next stop: San Francisco.",
  },
  eyebrow: "Now",
  title: "Now.",
  intro:
    "ScoutHalo is live, with no paying customers yet. So the order here is deliberate: a product worth coming back to, its first customers, then the funding and team to grow it.",
  indexLabel: "Priorities",
  statusLabel: "Where things stand",
  status: [
    { term: "Product", value: "Live, with Free and Pro plans and working payments" },
    { term: "Users", value: "A small number so far, no paying customers yet" },
    { term: "Team", value: "Sole founder, full-time" },
    { term: "Company", value: "ScoutHalo, Inc. · Delaware, September 2026" },
    { term: "Based", value: "Currently based in Uruguay. Next stop: San Francisco." },
  ],
  roles: [
    {
      title: "AI / Backend Engineering",
      focus: "The search pipeline, the AI reasoning behind each result, and the systems that serve it.",
    },
    {
      title: "Product Engineering",
      focus: "The product end to end: search, results, saved places, collections, and plans.",
    },
    {
      title: "Data / Location Intelligence",
      focus: "Place data, enrichment, and the evidence behind every recommendation.",
    },
    {
      title: "Product Design",
      focus: "How people describe what they need, understand the results, and decide.",
    },
    {
      title: "Brand & Growth",
      focus: "How ScoutHalo is told, and how the people it's for find it.",
    },
  ],
  roleTerms: {
    where: ["Where", "Next stop: San Francisco · see Location below"],
    status: ["Status", "No open positions yet; I'd rather meet the right people early"],
  },
  teamAfter: (
    <p>
      If one of these sounds like you, tell me which, and what you&apos;ve built. The systems
      you&apos;d be working on are described on{" "}
      <Link href={href("en", "/engineering")}>Engineering &amp; Product</Link>.
    </p>
  ),
  priorities: [
    {
      id: "building",
      index: "01 · Product",
      title: "A product people come back to.",
      body: (
        <>
          <p>
            The first version works. Now it has to be good enough that people return to it on
            their own: results they can trust, clear reasons why each place fits, and less
            distance between a question and a decision.
          </p>
          <p>
            I want those improvements to come from how people actually use ScoutHalo, not from
            what I assume they need.{" "}
            <Link href={href("en", "/engineering#systems")}>What&apos;s already built</Link>.
          </p>
        </>
      ),
    },
    {
      id: "customers",
      index: "02 · Customers",
      title: "Proving people want it.",
      body: (
        <>
          <p>
            Getting the first paying customers is the most important test in front of ScoutHalo.
          </p>
          <p>
            That means finding out who needs it most (travelers, people planning a night out,
            remote workers, event planners, creators, production teams) and where it&apos;s
            useful enough that people will pay. I&apos;d rather learn that from real usage and
            real conversations than decide it in advance.
          </p>
        </>
      ),
    },
    {
      id: "raising",
      index: "03 · Funding",
      title: "Preparing to raise.",
      body: (
        <>
          <p>
            I&apos;m preparing to raise ScoutHalo&apos;s first round. Until now it has been built
            on my own time and my family&apos;s support.
          </p>
          <p>
            Funding is what lets me move faster on the rest of this page: bringing in the first
            people, putting ScoutHalo in front of the people it&apos;s for, and having enough
            runway to find out what works.
          </p>
        </>
      ),
    },
    {
      id: "team",
      index: "04 · Founding team",
      title: "Who I'm looking for.",
      body: (
        <>
          <p>
            I&apos;m ScoutHalo&apos;s sole founder, and I&apos;m not looking for a cofounder. What
            I want to build is a strong founding team: a few exceptional people who can take real
            ownership of big parts of the product and the company, and who want that
            responsibility.
          </p>
          <p>These are the areas where that matters most:</p>
        </>
      ),
    },
    {
      id: "location",
      index: "05 · Location",
      title: "Where I'll build.",
      body: (
        <>
          <p>Currently based in Uruguay. Next stop: San Francisco.</p>
          <p>
            I want to build ScoutHalo where the right people, investors, and customers are. I
            haven&apos;t moved yet, and this page will say so when I do.
          </p>
        </>
      ),
    },
  ],
  next: {
    eyebrow: "Next",
    title: "This page will change.",
    text: "As things happen, from the first paying customers to funding, the first people on the team and the move to San Francisco, I'll update it here.",
    contact: "Get in touch →",
    try: "Try ScoutHalo ↗",
  },
};

const es: NowCopy = {
  meta: {
    title: "Ahora | Facundo Franco",
    description:
      "En qué está enfocado Facundo Franco: mejorar ScoutHalo, conseguir sus primeros clientes de pago, preparar su primera ronda de inversión y formar un equipo fundador. Actualmente en Uruguay. Próxima parada: San Francisco.",
  },
  eyebrow: "Ahora",
  title: "Ahora.",
  intro:
    "ScoutHalo está en funcionamiento, todavía sin clientes de pago. Por eso el orden es deliberado: un producto al que valga la pena volver, sus primeros clientes y, después, la financiación y el equipo para crecer.",
  indexLabel: "Prioridades",
  statusLabel: "Dónde estamos",
  status: [
    { term: "Producto", value: "En funcionamiento, con planes Free y Pro y pagos operativos" },
    { term: "Usuarios", value: "Pocos por ahora, todavía sin clientes de pago" },
    { term: "Equipo", value: "Fundador único, a tiempo completo" },
    { term: "Empresa", value: "ScoutHalo, Inc. · Delaware, septiembre de 2026" },
    { term: "Ubicación", value: "Actualmente en Uruguay. Próxima parada: San Francisco." },
  ],
  roles: [
    {
      title: "Ingeniería de IA / Backend",
      focus: "El pipeline de búsqueda, el razonamiento de IA detrás de cada resultado y los sistemas que lo sirven.",
    },
    {
      title: "Ingeniería de producto",
      focus: "El producto de punta a punta: búsqueda, resultados, lugares guardados, colecciones y planes.",
    },
    {
      title: "Datos / Inteligencia de ubicación",
      focus: "Los datos de lugares, su enriquecimiento y la evidencia detrás de cada recomendación.",
    },
    {
      title: "Diseño de producto",
      focus: "Cómo las personas describen lo que necesitan, entienden los resultados y deciden.",
    },
    {
      title: "Marca y crecimiento",
      focus: "Cómo se cuenta ScoutHalo y cómo lo encuentran las personas para las que existe.",
    },
  ],
  roleTerms: {
    where: ["Dónde", "Próxima parada: San Francisco · ver Ubicación más abajo"],
    status: ["Estado", "Todavía no hay puestos abiertos; prefiero conocer a las personas adecuadas desde temprano"],
  },
  teamAfter: (
    <p>
      Si alguna de estas áreas va contigo, cuéntame cuál y qué has construido. Los sistemas en
      los que trabajarías están descritos en{" "}
      <Link href={href("es", "/engineering")}>Ingeniería y producto</Link>.
    </p>
  ),
  priorities: [
    {
      id: "building",
      index: "01 · Producto",
      title: "Un producto al que la gente vuelva.",
      body: (
        <>
          <p>
            La primera versión funciona. Ahora tiene que ser lo suficientemente buena como para
            que la gente vuelva por su cuenta: resultados en los que pueda confiar, razones claras
            de por qué encaja cada lugar y menos distancia entre una pregunta y una decisión.
          </p>
          <p>
            Quiero que esas mejoras surjan de cómo la gente usa realmente ScoutHalo, no de lo que
            yo supongo que necesita.{" "}
            <Link href={href("es", "/engineering#systems")}>Lo que ya está construido</Link>.
          </p>
        </>
      ),
    },
    {
      id: "customers",
      index: "02 · Clientes",
      title: "Demostrar que la gente lo quiere.",
      body: (
        <>
          <p>
            Conseguir los primeros clientes de pago es la prueba más importante que ScoutHalo
            tiene por delante.
          </p>
          <p>
            Eso significa descubrir quién lo necesita más (viajeros, personas que planean una
            salida, trabajadores remotos, organizadores de eventos, creadores de contenido,
            equipos de producción) y dónde es lo suficientemente útil como para que la gente
            pague. Prefiero aprenderlo del uso real y de conversaciones reales que decidirlo de
            antemano.
          </p>
        </>
      ),
    },
    {
      id: "raising",
      index: "03 · Financiación",
      title: "Preparando la ronda.",
      body: (
        <>
          <p>
            Estoy preparando la primera ronda de inversión de ScoutHalo. Hasta ahora se construyó
            con mi propio tiempo y el apoyo de mi familia.
          </p>
          <p>
            La financiación es lo que me permite avanzar más rápido en todo lo demás de esta
            página: sumar a las primeras personas, poner ScoutHalo frente a quienes lo necesitan y
            tener margen suficiente para descubrir qué funciona.
          </p>
        </>
      ),
    },
    {
      id: "team",
      index: "04 · Equipo fundador",
      title: "A quién estoy buscando.",
      body: (
        <>
          <p>
            Soy el único fundador de ScoutHalo y no estoy buscando un cofundador. Lo que quiero
            construir es un equipo fundador sólido: unas pocas personas excepcionales capaces de
            hacerse cargo de verdad de partes importantes del producto y de la empresa, y que
            quieran esa responsabilidad.
          </p>
          <p>Estas son las áreas donde más importa:</p>
        </>
      ),
    },
    {
      id: "location",
      index: "05 · Ubicación",
      title: "Dónde voy a construir.",
      body: (
        <>
          <p>Actualmente en Uruguay. Próxima parada: San Francisco.</p>
          <p>
            Quiero construir ScoutHalo donde están las personas, los inversores y los clientes
            adecuados. Todavía no me mudé, y esta página lo dirá cuando lo haga.
          </p>
        </>
      ),
    },
  ],
  next: {
    eyebrow: "Lo que sigue",
    title: "Esta página va a cambiar.",
    text: "A medida que pasen cosas, desde los primeros clientes de pago hasta la financiación, las primeras personas del equipo y la mudanza a San Francisco, la iré actualizando aquí.",
    contact: "Contáctame →",
    try: "Probar ScoutHalo ↗",
  },
};

export const now: Localized<NowCopy> = { en, es };
