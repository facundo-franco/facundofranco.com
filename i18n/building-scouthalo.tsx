// /building-scouthalo copy, English and Spanish. Images and their sizes live
// in the view; here are the words, the alt text and the captions.
import type { ReactNode } from "react";
import Link from "next/link";
import { href, type Localized } from "@/lib/i18n";

type Chapter = {
  id: "the-idea" | "the-first-version" | "all-in" | "incorporated" | "today" | "where-its-going";
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  figure?: { alt: string; caption: string };
  body: ReactNode;
};

export type StoryCopy = {
  headline: string;
  pageTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  intro: string;
  chaptersLabel: string;
  // Dates: the note itself, and the ScoutHalo repository history (ScoutNYC v1
  // built 30 Mar 2026; rebranded ScoutHalo 28 May 2026). Development dates, not
  // public launch dates. Incorporation: Delaware certificate, 9 Sep 2026.
  chronology: { when: string; what: string; href: string }[];
  carouselLabel: string;
  carouselCaption: string;
  // Original ScoutNYC screenshots, in story order: landing page first.
  slideAlts: string[];
  chapters: Chapter[];
  ctas: { try: string; now: string; systems: string };
};

const en: StoryCopy = {
  headline: "Building ScoutHalo: from a note to a product",
  // The <title> carries the author's name, so the page also answers name searches.
  pageTitle: "Building ScoutHalo | Facundo Franco",
  description:
    "How a note in Facundo Franco's phone became ScoutHalo: the AI-powered discovery platform for real-world places, built by directing AI coding agents. Live, and still early.",
  eyebrow: "ScoutHalo",
  title: "Building ScoutHalo.",
  intro: "How an idea sitting in my Notes turned into the company I'm building today.",
  chaptersLabel: "Chapters",
  chronology: [
    { when: "Oct 2025", what: "The note", href: "#the-idea" },
    { when: "Mar 2026", what: "ScoutNYC built", href: "#the-first-version" },
    { when: "Apr–Sep 2026", what: "ScoutHalo, focused build", href: "#all-in" },
    { when: "Sep 2026", what: "ScoutHalo, Inc.", href: "#incorporated" },
    { when: "Today", what: "Live, and early", href: "#today" },
    { when: "Next", what: "Where it's going", href: "#where-its-going" },
  ],
  carouselLabel: "Screenshots of the original ScoutNYC website",
  carouselCaption: "ScoutNYC, built March 2026",
  slideAlts: [
    "ScoutNYC landing page on iPhone: “Stop losing shoot days to bad location decisions.”",
    "ScoutNYC landing page on iPhone: the “Send me your shoot — get locations today” button and the How it works steps.",
    "ScoutNYC landing page on iPhone: The Problem section with three cards.",
    "ScoutNYC landing page on iPhone: “Every location is a fully validated execution brief.” with the What you get per location list.",
    "ScoutNYC execution library on iPhone: NYC shoot locations, with cards for Brooklyn Bridge and DUMBO locations.",
  ],
  chapters: [
    {
      id: "the-idea",
      eyebrow: "01 · October 2025",
      title: "It started with a note.",
      lead: (
        <p>
          In October 2025, I wrote down an idea: an app for finding specific places for different
          kinds of creators. It was one of those random ideas you capture before you forget it.
          Then I left it there.
        </p>
      ),
      figure: {
        alt: "Screenshot of the original iPhone note, dated 9 October 2025, reading: “App para encontrar lugares especificos para cada creador de contenido.”",
        caption: "Original note, 9 October 2025",
      },
      body: (
        <>
          <p>
            That summer, Uruguay&apos;s summer of 2025–26, I was working at a friend&apos;s pub.
            When the season ended, I wasn&apos;t entirely sure what I was going to do next.
          </p>
          <p>
            I started spending every day working with AI and learning what I could build with it.
            A few weeks later, I went back to that note and decided to give the idea a shot.
          </p>
          <p>
            It began with a landing page, some early experiments, and eventually the first version
            of what would become ScoutHalo.
          </p>
        </>
      ),
    },
    {
      id: "the-first-version",
      eyebrow: "02 · March 2026",
      title: "I started small.",
      lead: (
        <>
          <p>The idea eventually became something I wanted to test.</p>
          <p>
            I learned software development on my own: Udemy courses and about 20 hands-on projects
            from 2022 to 2024, from full-stack apps to interactive maps. AI gave me a way to build
            something far bigger on that foundation. The first version was called ScoutNYC. The
            plan was simple: start with one city, build a useful collection of shoot locations,
            then expand to Los Angeles, Miami, and beyond.
          </p>
        </>
      ),
      body: (
        <>
          <p>
            I built the first website and started adding locations manually. Each one needed the
            information I thought a creator would need to actually use it: where to shoot, how to
            frame it, when to go, and what could go wrong.
          </p>
          <p>It worked well enough to prove the concept to myself.</p>
          <p className="chapter-emphasis">
            But it also exposed the problem with the way I was building it: I was the database.
          </p>
          <p>
            Every new location required me to find it, research it, structure the information, and
            upload it myself. Getting from a handful of locations in New York to thousands around
            the world wasn&apos;t going to happen that way.
          </p>
          <p>I needed a different way to build it, and AI was about to give me one.</p>
        </>
      ),
    },
    {
      id: "all-in",
      eyebrow: "03 · Apr–Sep 2026",
      title: "Then I went all in.",
      lead: (
        <>
          <p>
            In May 2026, I renamed ScoutNYC to ScoutHalo. Around the same time, I found a better
            way to build it.
          </p>
          <p>
            Instead of manually building a database of places, I started using AI to understand
            what people were looking for, search for real locations, and evaluate how well those
            places matched their needs.
          </p>
        </>
      ),
      figure: {
        alt: "The small room where ScoutHalo was built: a desk with a computer and chair beside a bed, under a window.",
        caption: "Where I built ScoutHalo: Uruguay, Jun–Aug 2026.",
      },
      body: (
        <>
          <p>
            The problem that had made the first version impossible to scale started to look
            solvable. I realized I could build the product differently, and this time I decided to
            go all in.
          </p>
          <p>
            From April to September 2026 I worked on it with full focus: about five months that
            took ScoutHalo from experiments to its first functioning version, around August and
            September. In its early months I was also working on Sella, my first AI product, a
            sales assistant for e-commerce that I put in front of potential customers myself.
          </p>
          <p>
            The most intensive stretch of those five months was the winter, from June to August.
            I spent it in one small room in Uruguay, with a bed next to my desk and a computer. For
            about three months, most days started when I woke up and ended when I went to sleep.
          </p>
          <p>
            Most of ScoutHalo&apos;s code was written by AI. I built it by directing several
            Claude Code agents in parallel, with ChatGPT as a reasoning partner.{" "}
            <Link href={href("en", "/engineering#ai-native")}>How that workflow works</Link>.
          </p>
          <p>
            My job was everything around the code. Deciding what ScoutHalo should be and who it
            was for. Breaking the work into pieces, writing the instructions, testing what came
            back, and deciding what was good enough to ship and what had to be redone. The
            product, and every decision behind it, is mine.
          </p>
          <p>
            I wasn&apos;t working a job during that period. My family made it possible for me to
            take that risk. They supported me emotionally and financially, helping cover my basic
            living expenses and the tools I needed to keep building.
          </p>
          <p>
            That support gave me something incredibly valuable: time. I used it to turn the rough
            idea I&apos;d written in Notes into the first real version of ScoutHalo, and it&apos;s
            why I could make the decision to work on it full-time, which I still do. The product
            has kept evolving since.
          </p>
        </>
      ),
    },
    {
      id: "incorporated",
      eyebrow: "04 · September 2026",
      title: "Then it became a company.",
      lead: (
        <p>
          On September 9, 2026, ScoutHalo, Inc. was incorporated in Delaware, in the United
          States.
        </p>
      ),
      figure: {
        alt: "The State of Delaware's certification of the certificate of incorporation of ScoutHalo, Inc., filed on September 9, 2026. Administrative identifiers are hidden.",
        caption: "Delaware certificate, 9 September 2026 · identifiers hidden",
      },
      body: (
        <>
          <p>A small step on paper, but it made the commitment formal.</p>
          <p>
            Two days later, I joined a DataCamp webinar on becoming an AI agent operator, talking
            about what I&apos;d learned building ScoutHalo. It was my first time speaking in
            public.{" "}
            <Link href={href("en", "/media#datacamp-ai-agent-operator")}>More about the webinar</Link>.
          </p>
        </>
      ),
    },
    {
      id: "today",
      eyebrow: "05 · Today",
      title: "Live, and early.",
      lead: (
        <>
          <p>What started as a sentence in my Notes became ScoutNYC, and eventually ScoutHalo.</p>
          <p>
            ScoutHalo is live. Anyone can sign up and search for free, and a Pro plan adds more
            searches and tools for production work, and payments are working.
          </p>
        </>
      ),
      figure: {
        alt: "ScoutHalo's homepage on a phone: “AI search for places and things to do. Describe what you need. Find the right place.” above a search box with the example “Rooftop bar with sunset views for drinks with friends in Lisbon.”",
        caption: "scouthalo.com, October 2026.",
      },
      body: (
        <>
          <p>
            You describe what you need in a sentence, or start from a photo. ScoutHalo finds real
            places, explains why each one fits and what to confirm before you go, and helps you
            save, compare, and decide, whether it&apos;s a dinner, a trip, a place to work, a
            venue, or an experience.
          </p>
          <p>
            Production scouting, where ScoutNYC began, is still one of those uses, and it&apos;s
            where most of the Pro tools are.
          </p>
          <p className="chapter-emphasis">
            It&apos;s also early. A small number of people use it, and no one is paying yet.
          </p>
          <p>
            A product that works isn&apos;t the same as a product people need. Closing that gap is
            the work now: putting ScoutHalo in front of the right people, learning from how they
            use it, and finding out where the demand is real.
          </p>
        </>
      ),
    },
    {
      id: "where-its-going",
      eyebrow: "06 · Next",
      title: "Where it's going.",
      body: (
        <>
          <p>
            Maps tell you where places are. Reviews tell you what other people thought. Neither
            tells you whether a place fits what you actually need. That gap is what ScoutHalo is
            built around.
          </p>
          <p>
            The long-term ambition is to build the intelligence layer for the physical world. This
            is where I want to take ScoutHalo, not what it does today.
          </p>
          <p>
            First, discovery: a global database of extraordinary places that traditional search
            struggles to surface. Each one understood in depth, from its architecture and
            surroundings to its spaces, views, light, and accessibility, and grounded in real-world
            evidence, not assumptions.
          </p>
          <p>
            Then, inspiration for when you don&apos;t know what to search for: curated collections,
            and recommendations shaped by your interests, your taste, and where you are. Plans,
            where you organize and compare places today, would become an agent that helps you plan
            a trip, a production, or an experience. And creators, travelers, photographers, and
            curious people would have a community built around places and their stories.
          </p>
          <p>
            That&apos;s a long way from here. It starts with the first customers, the funding to
            move faster, and a founding team of people who can own big parts of it.
          </p>
          <p className="chapter-emphasis">This is still the beginning.</p>
        </>
      ),
    },
  ],
  ctas: {
    try: "Try ScoutHalo ↗",
    now: "What I'm focused on now →",
    systems: "The systems behind it →",
  },
};

const es: StoryCopy = {
  headline: "Creando ScoutHalo: de una nota a un producto",
  pageTitle: "Creando ScoutHalo | Facundo Franco",
  description:
    "Cómo una nota en el teléfono de Facundo Franco se convirtió en ScoutHalo: la plataforma impulsada por IA para descubrir lugares reales, construida dirigiendo agentes de programación con IA. En funcionamiento y todavía en una etapa temprana.",
  eyebrow: "ScoutHalo",
  title: "Creando ScoutHalo.",
  intro: "Cómo una idea guardada en mis Notas se convirtió en la empresa que estoy construyendo hoy.",
  chaptersLabel: "Capítulos",
  chronology: [
    { when: "Oct 2025", what: "La nota", href: "#the-idea" },
    { when: "Mar 2026", what: "Nace ScoutNYC", href: "#the-first-version" },
    { when: "Abr–sep 2026", what: "ScoutHalo, desarrollo concentrado", href: "#all-in" },
    { when: "Sep 2026", what: "ScoutHalo, Inc.", href: "#incorporated" },
    { when: "Hoy", what: "En funcionamiento, en etapa temprana", href: "#today" },
    { when: "Lo que viene", what: "Hacia dónde va", href: "#where-its-going" },
  ],
  carouselLabel: "Capturas del sitio web original de ScoutNYC",
  carouselCaption: "ScoutNYC, creado en marzo de 2026",
  slideAlts: [
    "Página de inicio de ScoutNYC en un iPhone: “Stop losing shoot days to bad location decisions.” (Deja de perder días de rodaje por malas decisiones de locación).",
    "Página de inicio de ScoutNYC en un iPhone: el botón “Send me your shoot — get locations today” y los pasos de How it works (cómo funciona).",
    "Página de inicio de ScoutNYC en un iPhone: la sección The Problem (el problema), con tres tarjetas.",
    "Página de inicio de ScoutNYC en un iPhone: “Every location is a fully validated execution brief.” con la lista de lo que incluye cada locación.",
    "Biblioteca de locaciones de ScoutNYC en un iPhone: locaciones de rodaje en Nueva York, con tarjetas del Puente de Brooklyn y de DUMBO.",
  ],
  chapters: [
    {
      id: "the-idea",
      eyebrow: "01 · Octubre de 2025",
      title: "Empezó con una nota.",
      lead: (
        <p>
          En octubre de 2025 anoté una idea: una app para encontrar lugares específicos para
          distintos tipos de creadores de contenido. Era una de esas ideas sueltas que uno anota
          antes de olvidarla. Y ahí quedó.
        </p>
      ),
      figure: {
        alt: "Captura de la nota original del iPhone, del 9 de octubre de 2025, que dice: “App para encontrar lugares especificos para cada creador de contenido.”",
        caption: "La nota original, 9 de octubre de 2025",
      },
      body: (
        <>
          <p>
            Ese verano, el verano uruguayo de 2025–26, trabajaba en el pub de un amigo. Cuando
            terminó la temporada, no tenía del todo claro qué iba a hacer después.
          </p>
          <p>
            Empecé a pasar todos los días trabajando con IA y aprendiendo qué podía construir con
            ella. Unas semanas después, volví a esa nota y decidí intentarlo.
          </p>
          <p>
            Empezó con una landing page, algunos experimentos iniciales y, con el tiempo, la
            primera versión de lo que se convertiría en ScoutHalo.
          </p>
        </>
      ),
    },
    {
      id: "the-first-version",
      eyebrow: "02 · Marzo de 2026",
      title: "Empecé de a poco.",
      lead: (
        <>
          <p>Con el tiempo, la idea se volvió algo que quería poner a prueba.</p>
          <p>
            Aprendí desarrollo de software por mi cuenta: cursos de Udemy y unos 20 proyectos
            prácticos entre 2022 y 2024, desde aplicaciones full-stack hasta mapas interactivos. La
            IA me dio la forma de construir algo mucho más grande sobre esa base. La primera
            versión se llamó ScoutNYC. El plan era simple: empezar con una ciudad, armar una
            colección útil de locaciones de rodaje y después expandirme a Los Ángeles, Miami y
            más allá.
          </p>
        </>
      ),
      body: (
        <>
          <p>
            Construí el primer sitio web y empecé a cargar locaciones a mano. Cada una necesitaba
            la información que yo creía que un creador necesitaría para usarla de verdad: dónde
            filmar, cómo encuadrar, cuándo ir y qué podía salir mal.
          </p>
          <p>Funcionó lo suficientemente bien como para demostrarme que el concepto tenía sentido.</p>
          <p className="chapter-emphasis">
            Pero también dejó en evidencia el problema de cómo lo estaba construyendo: la base de
            datos era yo.
          </p>
          <p>
            Cada nueva locación requería que yo la encontrara, la investigara, estructurara la
            información y la subiera. Pasar de un puñado de locaciones en Nueva York a miles en
            todo el mundo no iba a suceder de esa manera.
          </p>
          <p>Necesitaba otra forma de construirlo, y la IA estaba a punto de dármela.</p>
        </>
      ),
    },
    {
      id: "all-in",
      eyebrow: "03 · Abr–sep 2026",
      title: "Entonces fui con todo.",
      lead: (
        <>
          <p>
            En mayo de 2026 cambié el nombre de ScoutNYC a ScoutHalo. Por la misma época, encontré
            una mejor forma de construirlo.
          </p>
          <p>
            En lugar de armar a mano una base de datos de lugares, empecé a usar IA para entender
            qué buscaba la gente, buscar lugares reales y evaluar qué tan bien se ajustaban esos
            lugares a lo que necesitaban.
          </p>
        </>
      ),
      figure: {
        alt: "La pequeña habitación donde se construyó ScoutHalo: un escritorio con una computadora y una silla junto a una cama, bajo una ventana.",
        caption: "Donde construí ScoutHalo: Uruguay, jun–ago 2026.",
      },
      body: (
        <>
          <p>
            El problema que había hecho imposible escalar la primera versión empezó a parecer
            solucionable. Me di cuenta de que podía construir el producto de otra manera y esta vez
            decidí ir con todo.
          </p>
          <p>
            De abril a septiembre de 2026 trabajé en él con dedicación total: unos cinco meses que
            llevaron a ScoutHalo de los experimentos a su primera versión funcional, alrededor de
            agosto y septiembre. En sus primeros meses también trabajaba en Sella, mi primer
            producto de IA, un asistente de ventas para e-commerce que presenté yo mismo a
            potenciales clientes.
          </p>
          <p>
            El tramo más intenso de esos cinco meses fue el invierno, de junio a agosto. Lo pasé en
            una pequeña habitación en Uruguay, con una cama al lado del escritorio y una
            computadora. Durante unos tres meses, la mayoría de los días empezaban cuando me
            despertaba y terminaban cuando me iba a dormir.
          </p>
          <p>
            La mayor parte del código de ScoutHalo la escribió la IA. Lo construí dirigiendo
            varios agentes de Claude Code en paralelo, con ChatGPT como compañero de razonamiento.{" "}
            <Link href={href("es", "/engineering#ai-native")}>Cómo funciona ese flujo de trabajo</Link>.
          </p>
          <p>
            Mi trabajo era todo lo que rodea al código. Decidir qué debía ser ScoutHalo y para
            quién. Dividir el trabajo en partes, escribir las instrucciones, probar lo que volvía y
            decidir qué estaba listo para publicarse y qué había que rehacer. El producto, y cada
            decisión detrás de él, son míos.
          </p>
          <p>
            En ese período no tenía otro trabajo. Mi familia hizo posible que asumiera ese riesgo.
            Me apoyaron emocional y económicamente, ayudándome a cubrir mis gastos básicos y las
            herramientas que necesitaba para seguir construyendo.
          </p>
          <p>
            Ese apoyo me dio algo increíblemente valioso: tiempo. Lo usé para convertir la idea
            vaga que había anotado en Notas en la primera versión real de ScoutHalo, y es la razón
            por la que pude decidir dedicarme a ello a tiempo completo, como sigo haciendo hoy. El
            producto no ha dejado de evolucionar desde entonces.
          </p>
        </>
      ),
    },
    {
      id: "incorporated",
      eyebrow: "04 · Septiembre de 2026",
      title: "Y se convirtió en una empresa.",
      lead: (
        <p>
          El 9 de septiembre de 2026 se constituyó ScoutHalo, Inc. en Delaware, Estados Unidos.
        </p>
      ),
      figure: {
        alt: "La certificación del Estado de Delaware del certificado de constitución de ScoutHalo, Inc., presentado el 9 de septiembre de 2026. Los identificadores administrativos están ocultos.",
        caption: "Certificado de Delaware, 9 de septiembre de 2026 · identificadores ocultos",
      },
      body: (
        <>
          <p>Un paso pequeño en lo formal, pero que hizo oficial el compromiso.</p>
          <p>
            Dos días después participé en un webinar de DataCamp sobre cómo convertirse en
            operador de agentes de IA, donde hablé de lo que había aprendido construyendo
            ScoutHalo. Fue la primera vez que hablé en público.{" "}
            <Link href={href("es", "/media#datacamp-ai-agent-operator")}>Más sobre el webinar</Link>.
          </p>
        </>
      ),
    },
    {
      id: "today",
      eyebrow: "05 · Hoy",
      title: "En funcionamiento, y en una etapa temprana.",
      lead: (
        <>
          <p>
            Lo que empezó como una frase en mis Notas se convirtió en ScoutNYC y, con el tiempo,
            en ScoutHalo.
          </p>
          <p>
            ScoutHalo está en funcionamiento. Cualquiera puede registrarse y buscar gratis, un plan
            Pro suma más búsquedas y herramientas para trabajo de producción, y los pagos
            funcionan.
          </p>
        </>
      ),
      figure: {
        alt: "La página de inicio de ScoutHalo en un teléfono: “AI search for places and things to do. Describe what you need. Find the right place.” sobre un buscador con el ejemplo “Rooftop bar with sunset views for drinks with friends in Lisbon.”",
        caption: "scouthalo.com, octubre de 2026.",
      },
      body: (
        <>
          <p>
            Describes lo que necesitas en una frase, o partes de una foto. ScoutHalo encuentra
            lugares reales, explica por qué encaja cada uno y qué conviene confirmar antes de ir,
            y te ayuda a guardar, comparar y decidir, ya sea una cena, un viaje, un lugar para
            trabajar, un espacio para un evento o una experiencia.
          </p>
          <p>
            El scouting de locaciones para producciones, donde empezó ScoutNYC, sigue siendo uno
            de esos usos, y es donde están la mayoría de las herramientas Pro.
          </p>
          <p className="chapter-emphasis">
            También está en una etapa temprana. Lo usa poca gente y todavía nadie paga.
          </p>
          <p>
            Un producto que funciona no es lo mismo que un producto que la gente necesita. Cerrar
            esa brecha es el trabajo ahora: poner ScoutHalo frente a las personas adecuadas,
            aprender de cómo lo usan y descubrir dónde la demanda es real.
          </p>
        </>
      ),
    },
    {
      id: "where-its-going",
      eyebrow: "06 · Lo que viene",
      title: "Hacia dónde va.",
      body: (
        <>
          <p>
            Los mapas te dicen dónde están los lugares. Las reseñas te dicen qué pensaron otras
            personas. Ninguno te dice si un lugar encaja con lo que realmente necesitas. ScoutHalo
            está construido en torno a esa brecha.
          </p>
          <p>
            La ambición a largo plazo es construir la capa de inteligencia del mundo físico. Es
            adonde quiero llevar ScoutHalo, no lo que hace hoy.
          </p>
          <p>
            Primero, el descubrimiento: una base de datos global de lugares extraordinarios que los
            buscadores tradicionales rara vez muestran. Cada uno entendido en profundidad, desde su
            arquitectura y su entorno hasta sus espacios, vistas, luz y accesibilidad, y con base en
            evidencia del mundo real, no en suposiciones.
          </p>
          <p>
            Después, la inspiración para cuando no sabes qué buscar: colecciones curadas y
            recomendaciones adaptadas a tus intereses, tu gusto y el lugar donde estás. Los planes,
            donde hoy organizas y comparas lugares, se convertirían en un agente que te ayude a
            planificar un viaje, una producción o una experiencia. Y creadores, viajeros, fotógrafos
            y personas curiosas tendrían una comunidad en torno a los lugares y sus historias.
          </p>
          <p>
            Falta mucho para eso. Empieza por los primeros clientes, la financiación para avanzar
            más rápido y un equipo fundador de personas capaces de hacerse cargo de partes
            importantes del proyecto.
          </p>
          <p className="chapter-emphasis">Esto recién empieza.</p>
        </>
      ),
    },
  ],
  ctas: {
    try: "Probar ScoutHalo ↗",
    now: "En qué estoy enfocado ahora →",
    systems: "Los sistemas detrás →",
  },
};

export const story: Localized<StoryCopy> = { en, es };
