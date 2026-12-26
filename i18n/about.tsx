// /about copy, English and Spanish. Chapters are written as markup so links
// and emphasis stay with the words; links use href(locale, path) so they
// point at the same language.
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { href, type Localized } from "@/lib/i18n";
import { AGENT_OPERATOR_THESIS_URL, ROLE_L } from "@/lib/site";

type Chapter = { id: string; eyebrow: string; title: string; body: ReactNode };

export type AboutCopy = {
  meta: { title: string; description: string };
  eyebrow: string;
  intro: string;
  photoAlt: string;
  photoCaption: string;
  glanceLabel: string;
  glance: { term: string; value: ReactNode }[];
  chapters: Chapter[];
  next: { eyebrow: string; title: string; text: string; story: string; build: string; visit: string };
  press: {
    eyebrow: string;
    title: string;
    text: string;
    oneLine: string;
    shortBio: string;
    photos: string;
    portrait: string;
    buenosAires: string;
    logo: string;
    logoFile: string;
    contact: string;
    more: string;
  };
};

const noteFigure = (alt: string, caption: string) => (
  <figure className="profile-figure">
    <div className="profile-figure-frame">
      <Image
        src="/images/scouthalo-original-note-october-2025.webp"
        alt={alt}
        width={924}
        height={2000}
        sizes="220px"
        quality={90}
      />
    </div>
    <figcaption className="profile-photo-caption">{caption}</figcaption>
  </figure>
);

const en: AboutCopy = {
  meta: {
    title: "About | Facundo Franco",
    description:
      "Facundo Franco's path from Punta del Este, Uruguay, through university, years of experiments and e-commerce operations, to building ScoutHalo full-time.",
  },
  eyebrow: "About",
  intro:
    "I grew up in Uruguay and took a fairly unconventional path into building companies. This is the short version of how I got here.",
  photoAlt: "Facundo Franco standing on a city street, with white apartment buildings behind him.",
  photoCaption: "Buenos Aires, Argentina, 2026",
  glanceLabel: "At a glance",
  // Only facts this site already tells (the chapters below, the story, /media).
  glance: [
    { term: "Born", value: "Montevideo, 2001" },
    { term: "Grew up", value: "Punta del Este, Uruguay" },
    { term: "Studied", value: "Business at the University of Palermo, Buenos Aires · one semester" },
    { term: "Learned to build", value: "Software development, self-taught on Udemy · about 20 projects, 2022–2024" },
    { term: "Operated", value: "E-commerce on Mercado Libre, Montevideo · about a year and a half" },
    {
      term: "First AI product",
      value: (
        <span className="role-cta">
          <Link href={href("en", "/engineering#sella")}>Sella, an AI sales assistant prototype · Mar–Jun 2026</Link>
        </span>
      ),
    },
    { term: "Now", value: `${ROLE_L.en}, full-time` },
    {
      term: "Spoke",
      value: (
        <span className="role-cta">
          <Link href={href("en", "/media")}>First public talk, a DataCamp webinar · September 2026</Link>
        </span>
      ),
    },
    {
      term: "On TV",
      value: (
        <span className="role-cta">
          <Link href={href("en", "/media/tv-interview-2026")}>Interviewed on Hasta el Hueso, Canal 2, Uruguay · 2026</Link>
        </span>
      ),
    },
    {
      term: "Published",
      value: (
        <span className="role-cta">
          <a href={AGENT_OPERATOR_THESIS_URL} target="_blank" rel="noopener">The thesis behind Agent Operator, my independent research and education initiative · December 2026 ↗</a>
        </span>
      ),
    },
    { term: "Based", value: "Currently based in Uruguay. Next stop: San Francisco." },
  ],
  chapters: [
    {
      id: "the-beginning",
      eyebrow: "01 · The beginning",
      title: "Growing up in Uruguay.",
      body: (
        <>
          <p>
            I was born in Montevideo in 2001 and grew up in Punta del Este, where my family moved
            when I was very young.
          </p>
          <p>
            I was fortunate to have a good childhood. I went to private school, learned English
            from an early age, and spent a lot of time playing and competing in tennis.
          </p>
          <p>
            We also traveled frequently, particularly to the United States. I got to experience
            places like New York, California, and Miami while I was still young. Looking back,
            that exposure had a much bigger impact on me than I understood at the time. Seeing
            different places, cultures, and ways of living expanded my idea of what was possible
            beyond Uruguay.
          </p>
          <p>
            I wasn&apos;t an especially consistent student. Some years I did well, others I
            didn&apos;t. But I was always drawn to particular subjects, especially history and
            geography. I was much more interested in understanding the world than in being good
            at school for its own sake.
          </p>
          <aside className="profile-pullquote" aria-label="Why ScoutHalo">
            <p>
              In a way, ScoutHalo is an extension of that curiosity: an attempt to make the
              physical world easier to search and understand.
            </p>
          </aside>
        </>
      ),
    },
    {
      id: "the-reset",
      eyebrow: "02 · The reset",
      title: "Three days in Buenos Aires.",
      body: (
        <>
          <p>
            After high school, I planned to move to Buenos Aires with a friend and study business
            at the University of Palermo. I wanted the degree, but more than anything, I wanted
            to leave home and experience life somewhere new.
          </p>
          <p>I moved into the apartment.</p>
          <p>Three days later, the pandemic hit.</p>
          <p>
            My parents called and told me to come home. I remember getting off the ferry in
            Colonia and seeing their faces. They could tell how frustrated I was. I had been
            waiting for that independence, and suddenly I was back in my childhood bedroom
            taking university classes through a screen.
          </p>
          <p>
            It didn&apos;t last long. I struggled with online university and left after the first
            semester.
          </p>
          <p>
            But I wasn&apos;t interested in doing nothing. I was taking courses on my own, reading
            constantly, and becoming increasingly interested in business and entrepreneurship.
          </p>
          <p>That became the beginning of a very different education.</p>
          <p>
            I tried e-commerce. I imported products into Uruguay and sold them locally. I worked
            on businesses with friends, explored services, tried to patent ideas, and
            experimented with more things than I can probably remember.
          </p>
          <p>Most of them went nowhere. But that period taught me something university hadn&apos;t:</p>
          <p className="profile-emphasis">
            I liked building things, testing ideas, and figuring out how businesses actually
            worked.
          </p>
          <p>
            From 2022 to 2024, that turned into learning to build software myself. Through
            Udemy courses I worked my way from HTML, CSS and JavaScript to React, Next.js,
            Node.js, Express and MongoDB, and completed about 20 projects along the way,
            including interactive maps built with Leaflet. I also took courses in Photoshop and
            Premiere Pro. There was no degree and no developer job at the end of it, but it
            changed what I believed I could make on my own.{" "}
            <Link href={href("en", "/engineering#foundation")}>More on that foundation</Link>.
          </p>
        </>
      ),
    },
    {
      id: "operating",
      eyebrow: "03 · Operating",
      title: "Learning how a business actually works.",
      body: (
        <>
          <p>
            Eventually, around 2024, I moved to Montevideo and got the opportunity to work
            inside an e-commerce business selling through Mercado Libre.
          </p>
          <p>
            It became my first real experience operating a business consistently. Monday through
            Saturday, full days, and plenty of work that followed me beyond normal hours.
          </p>
          <p>
            On a normal day we shipped 30 to 50 orders; on busy days, close to 80. I handled
            pricing, published and maintained a large catalog, wrote listings, managed sales, and
            dealt with customer complaints.
          </p>
          <p>
            When I started, the bottleneck was physical. Finding a single product in the warehouse
            could take up to an hour.
          </p>
          <p>
            The owner gave me a lot of freedom to fix things. I helped reorganize the warehouse and
            the way orders moved from inventory to dispatch. Later, the day&apos;s orders were
            usually prepared for dispatch by around 10:30 or 11 in the morning.
          </p>
          <p>
            That speed protected something that mattered just as much: the account&apos;s
            reputation on Mercado Libre. A late shipment, a cancellation, or a bad customer
            experience wasn&apos;t an abstract metric. Enough mistakes affected the account&apos;s
            standing, its visibility, and ultimately its ability to sell. Improving and protecting
            that reputation was a big part of my job.
          </p>
          <p>
            I spent about a year and a half doing it. It was demanding, but I loved it. For the
            first time, I was seeing how all the pieces of a business connected: pricing,
            merchandising, customers, operations, logistics, and execution.
          </p>
          <p className="profile-emphasis">
            It taught me more about running a business than anything I had done before.
          </p>
        </>
      ),
    },
    {
      id: "back-home",
      eyebrow: "04 · Back home",
      title: "Figuring out what came next.",
      body: (
        <>
          <p>
            Eventually, I decided to leave Montevideo and return home to Punta del Este. That
            transition wasn&apos;t particularly glamorous.
          </p>
          <p>
            During the following summer, I worked nights as a cashier at a friend&apos;s pub. Most
            shifts started around 8 PM and finished around 6 in the morning.
          </p>
          <p>
            When the season ended, I found myself back at home trying to figure out what came
            next.
          </p>
          <p>
            My interest in AI had started with ChatGPT in 2025. Early in 2026, watching people on X build
            real software with AI coding agents, I realized the skills I already had were enough
            to start. An idea I&apos;d written down months earlier was still sitting in my Notes.
            I decided to give it a shot.
          </p>
          {noteFigure(
            "Screenshot of the original iPhone note, dated 9 October 2025, reading: “App para encontrar lugares especificos para cada creador de contenido.”",
            "The note, 9 October 2025"
          )}
        </>
      ),
    },
  ],
  next: {
    eyebrow: "Next",
    title: "Building ScoutHalo.",
    text: "How that note became ScoutNYC in March 2026, then ScoutHalo, and why I decided to work on it full-time.",
    story: "Building ScoutHalo →",
    build: "How I build →",
    visit: "Visit ScoutHalo ↗",
  },
  press: {
    eyebrow: "Press",
    title: "Bio and photos.",
    text: "For articles, interviews, and event pages. Use the version that fits.",
    oneLine: "One line",
    shortBio: "Short bio",
    photos: "Photos",
    portrait: "Portrait · PNG, 1254 × 1254",
    buenosAires: "Buenos Aires, 2026 · JPG, 1578 × 1475",
    logo: "Logo",
    logoFile: "ScoutHalo · PNG, 1254 × 1254",
    contact: "Contact",
    more: "Talks, interviews, and press →",
  },
};

const es: AboutCopy = {
  meta: {
    title: "Sobre mí | Facundo Franco",
    description:
      "El camino de Facundo Franco desde Punta del Este, Uruguay, pasando por la universidad, años de experimentos y operaciones de e-commerce, hasta dedicarse a tiempo completo a ScoutHalo.",
  },
  eyebrow: "Sobre mí",
  intro:
    "Crecí en Uruguay y llegué a crear empresas por un camino bastante poco convencional. Esta es la versión corta de cómo llegué hasta aquí.",
  photoAlt: "Facundo Franco de pie en una calle de la ciudad, con edificios de apartamentos blancos detrás.",
  photoCaption: "Buenos Aires, Argentina, 2026",
  glanceLabel: "En resumen",
  glance: [
    { term: "Nací", value: "Montevideo, 2001" },
    { term: "Crecí", value: "Punta del Este, Uruguay" },
    { term: "Estudié", value: "Administración de Empresas en la Universidad de Palermo, Buenos Aires · un semestre" },
    { term: "Aprendí a construir", value: "Desarrollo de software, de forma autodidacta en Udemy · unos 20 proyectos, 2022–2024" },
    { term: "Operé", value: "E-commerce en Mercado Libre, Montevideo · alrededor de un año y medio" },
    {
      term: "Primer producto de IA",
      value: (
        <span className="role-cta">
          <Link href={href("es", "/engineering#sella")}>Sella, un prototipo de asistente de ventas con IA · mar–jun 2026</Link>
        </span>
      ),
    },
    { term: "Hoy", value: `${ROLE_L.es}, a tiempo completo` },
    {
      term: "Charlas",
      value: (
        <span className="role-cta">
          <Link href={href("es", "/media")}>Primera charla pública, un webinar de DataCamp · septiembre de 2026</Link>
        </span>
      ),
    },
    {
      term: "En TV",
      value: (
        <span className="role-cta">
          <Link href={href("es", "/media/tv-interview-2026")}>Entrevistado en Hasta el Hueso, Canal 2, Uruguay · 2026</Link>
        </span>
      ),
    },
    {
      term: "Publiqué",
      value: (
        <span className="role-cta">
          <a href={AGENT_OPERATOR_THESIS_URL} target="_blank" rel="noopener">La tesis de Agent Operator, mi iniciativa independiente de investigación y educación (en inglés) · diciembre de 2026 ↗</a>
        </span>
      ),
    },
    { term: "Vivo", value: "Actualmente en Uruguay. Próxima parada: San Francisco." },
  ],
  chapters: [
    {
      id: "the-beginning",
      eyebrow: "01 · El comienzo",
      title: "Crecer en Uruguay.",
      body: (
        <>
          <p>
            Nací en Montevideo en 2001 y crecí en Punta del Este, adonde mi familia se mudó
            cuando yo era muy chico.
          </p>
          <p>
            Tuve la suerte de tener una buena infancia. Fui a un colegio privado, aprendí inglés
            desde muy temprano y pasé mucho tiempo jugando y compitiendo en tenis.
          </p>
          <p>
            También viajábamos con frecuencia, sobre todo a Estados Unidos. Pude conocer lugares
            como Nueva York, California y Miami cuando todavía era joven. Mirando hacia atrás, esa
            experiencia me marcó mucho más de lo que entendía en ese momento. Ver lugares,
            culturas y formas de vivir distintas amplió mi idea de lo que era posible más allá de
            Uruguay.
          </p>
          <p>
            No fui un estudiante especialmente constante. Algunos años me fue bien y otros no.
            Pero siempre me atrajeron ciertas materias, sobre todo historia y geografía. Me
            interesaba mucho más entender el mundo que ser buen alumno por el simple hecho de
            serlo.
          </p>
          <aside className="profile-pullquote" aria-label="Por qué ScoutHalo">
            <p>
              En cierto modo, ScoutHalo es una extensión de esa curiosidad: un intento de que el
              mundo físico sea más fácil de buscar y de entender.
            </p>
          </aside>
        </>
      ),
    },
    {
      id: "the-reset",
      eyebrow: "02 · El reinicio",
      title: "Tres días en Buenos Aires.",
      body: (
        <>
          <p>
            Al terminar el liceo, planeaba mudarme a Buenos Aires con un amigo y estudiar
            Administración de Empresas en la Universidad de Palermo. Quería el título, pero más
            que nada quería irme de casa y vivir la experiencia de estar en un lugar nuevo.
          </p>
          <p>Me mudé al apartamento.</p>
          <p>Tres días después, llegó la pandemia.</p>
          <p>
            Mis padres me llamaron y me pidieron que volviera a casa. Recuerdo bajar del barco en
            Colonia y ver sus caras. Se daban cuenta de lo frustrado que estaba. Había esperado
            mucho esa independencia y, de repente, estaba otra vez en el cuarto de mi infancia,
            cursando la universidad a través de una pantalla.
          </p>
          <p>
            No duró mucho. La universidad online me costó y la dejé después del primer semestre.
          </p>
          <p>
            Pero no tenía ninguna intención de quedarme sin hacer nada. Hacía cursos por mi
            cuenta, leía constantemente y me interesaban cada vez más los negocios y el
            emprendimiento.
          </p>
          <p>Ese fue el comienzo de una educación muy distinta.</p>
          <p>
            Probé con el e-commerce. Importé productos a Uruguay y los vendí localmente. Trabajé
            en negocios con amigos, exploré servicios, intenté patentar ideas y experimenté con
            más cosas de las que probablemente puedo recordar.
          </p>
          <p>
            La mayoría no llegó a ningún lado. Pero esa etapa me enseñó algo que la universidad no
            me había enseñado:
          </p>
          <p className="profile-emphasis">
            Me gustaba construir cosas, poner a prueba ideas y entender cómo funcionan realmente
            los negocios.
          </p>
          <p>
            Entre 2022 y 2024, eso se convirtió en aprender a desarrollar software por mi cuenta.
            Con cursos de Udemy pasé de HTML, CSS y JavaScript a React, Next.js, Node.js, Express
            y MongoDB, y en el camino completé unos 20 proyectos, entre ellos mapas interactivos
            hechos con Leaflet. También hice cursos de Photoshop y Premiere Pro. Al final no hubo
            un título ni un trabajo como desarrollador, pero cambió lo que creía que podía crear
            por mi cuenta.{" "}
            <Link href={href("es", "/engineering#foundation")}>Más sobre esa base</Link>.
          </p>
        </>
      ),
    },
    {
      id: "operating",
      eyebrow: "03 · Operar",
      title: "Aprender cómo funciona realmente un negocio.",
      body: (
        <>
          <p>
            Con el tiempo, alrededor de 2024, me mudé a Montevideo y tuve la oportunidad de
            trabajar dentro de un negocio de e-commerce que vendía a través de Mercado Libre.
          </p>
          <p>
            Fue mi primera experiencia real operando un negocio de forma constante. De lunes a
            sábado, jornadas completas y mucho trabajo que me seguía más allá del horario normal.
          </p>
          <p>
            En un día normal despachábamos entre 30 y 50 pedidos; en los días de más movimiento,
            cerca de 80. Me encargaba de los precios, publicaba y mantenía un catálogo grande,
            redactaba las publicaciones, gestionaba las ventas y atendía los reclamos de los
            clientes.
          </p>
          <p>
            Cuando empecé, el cuello de botella era físico. Encontrar un solo producto en el
            depósito podía llevar hasta una hora.
          </p>
          <p>
            El dueño me dio mucha libertad para mejorar las cosas. Ayudé a reorganizar el depósito
            y la forma en que los pedidos pasaban del inventario al despacho. Más adelante, los
            pedidos del día solían estar listos para despachar alrededor de las 10:30 u 11 de la
            mañana.
          </p>
          <p>
            Esa velocidad protegía algo igual de importante: la reputación de la cuenta en Mercado
            Libre. Un envío atrasado, una cancelación o una mala experiencia de un cliente no eran
            una métrica abstracta. Suficientes errores afectaban la calificación de la cuenta, su
            visibilidad y, en definitiva, su capacidad de vender. Mejorar y proteger esa reputación
            era una parte importante de mi trabajo.
          </p>
          <p>
            Lo hice durante alrededor de un año y medio. Era exigente, pero me encantaba. Por
            primera vez veía cómo se conectaban todas las piezas de un negocio: precios,
            merchandising, clientes, operaciones, logística y ejecución.
          </p>
          <p className="profile-emphasis">
            Me enseñó más sobre cómo llevar adelante un negocio que cualquier otra cosa que hubiera
            hecho antes.
          </p>
        </>
      ),
    },
    {
      id: "back-home",
      eyebrow: "04 · De vuelta en casa",
      title: "Descubrir lo que venía después.",
      body: (
        <>
          <p>
            Con el tiempo, decidí dejar Montevideo y volver a Punta del Este. Esa transición no
            tuvo nada de glamorosa.
          </p>
          <p>
            Durante el verano siguiente trabajé de noche como cajero en el pub de un amigo. La
            mayoría de los turnos empezaban alrededor de las 8 de la noche y terminaban cerca de
            las 6 de la mañana.
          </p>
          <p>
            Cuando terminó la temporada, me encontré otra vez en casa, tratando de descubrir qué
            venía después.
          </p>
          <p>
            Mi interés por la IA había empezado con ChatGPT en 2025. A comienzos de 2026, viendo en X a
            personas que construían software real con agentes de programación con IA, me di cuenta
            de que las habilidades que ya tenía alcanzaban para empezar. Una idea que había
            anotado meses antes seguía guardada en mis Notas. Decidí intentarlo.
          </p>
          {noteFigure(
            "Captura de la nota original del iPhone, del 9 de octubre de 2025, que dice: “App para encontrar lugares especificos para cada creador de contenido.”",
            "La nota, 9 de octubre de 2025"
          )}
        </>
      ),
    },
  ],
  next: {
    eyebrow: "Lo que sigue",
    title: "Creando ScoutHalo.",
    text: "Cómo esa nota se convirtió en ScoutNYC en marzo de 2026, después en ScoutHalo, y por qué decidí dedicarme a ello a tiempo completo.",
    story: "Creando ScoutHalo →",
    build: "Cómo construyo →",
    visit: "Visitar ScoutHalo ↗",
  },
  press: {
    eyebrow: "Prensa",
    title: "Biografía y fotos.",
    text: "Para artículos, entrevistas y páginas de eventos. Usa la versión que mejor se adapte.",
    oneLine: "En una línea",
    shortBio: "Biografía breve",
    photos: "Fotos",
    portrait: "Retrato · PNG, 1254 × 1254",
    buenosAires: "Buenos Aires, 2026 · JPG, 1578 × 1475",
    logo: "Logo",
    logoFile: "ScoutHalo · PNG, 1254 × 1254",
    contact: "Contacto",
    more: "Charlas, entrevistas y prensa →",
  },
};

export const about: Localized<AboutCopy> = { en, es };
