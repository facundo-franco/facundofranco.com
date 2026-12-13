// /privacy copy, English and Spanish. Update both, and LAST_UPDATED in the
// view, whenever the site's handling of data changes.
import type { ReactNode } from "react";
import type { Localized } from "@/lib/i18n";

type Section = { id: string; index: string; title: string; body: ReactNode };

export type PrivacyCopy = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  intro: string;
  sections: (mail: ReactNode) => Section[];
};

const en: PrivacyCopy = {
  meta: {
    title: "Privacy | Facundo Franco",
    description:
      "How facundofranco.com handles data: no accounts, forms, or tracking cookies, just privacy-friendly analytics, an optional language preference, and email.",
  },
  eyebrow: "Legal",
  title: "Privacy.",
  intro:
    "This is my personal website. It has no accounts, forms, newsletter, or advertising, and it doesn't track you. This page explains the little data that is involved in visiting it.",
  sections: (mail) => [
    {
      id: "information",
      index: "01",
      title: "Information collected",
      body: (
        <p>
          You don&apos;t need to give me any personal information to use this site. The only
          personal information I receive directly is what you choose to send me by email.
        </p>
      ),
    },
    {
      id: "analytics",
      index: "02",
      title: "Analytics and basic usage data",
      body: (
        <>
          <p>
            The site uses Vercel Web Analytics and Vercel Speed Insights to understand, in
            aggregate, how it&apos;s used and how quickly it loads. They record things like the
            pages visited, the referring site, which outside links are followed (such as
            ScoutHalo or LinkedIn), approximate country, and device, browser, and operating
            system type, along with performance measurements such as load times.
          </p>
          <p>
            According to Vercel, Web Analytics doesn&apos;t use cookies, and visitors are
            identified only by a hash of the incoming request that is discarded after 24 hours. I
            see aggregate numbers, not individual people.
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      index: "03",
      title: "Cookies and local storage",
      body: (
        <>
          <p>
            The site sets one cookie, and only when you choose a language or close the language
            prompt. Called <code>lang</code>, it stores just &ldquo;en&rdquo; or &ldquo;es&rdquo;
            for a year, so the site opens in the language you picked and doesn&apos;t ask again.
            Closing the prompt stores &ldquo;closed&rdquo; until you close your browser. It
            isn&apos;t used for anything else or shared with anyone.
          </p>
          <p>
            The analytics don&apos;t set cookies, and the site doesn&apos;t use local storage or
            similar browser storage. That&apos;s why there&apos;s no cookie banner.
          </p>
        </>
      ),
    },
    {
      id: "third-parties",
      index: "04",
      title: "Third-party services",
      body: (
        <>
          <p>
            The site is hosted on Vercel, which also provides the analytics above. Like any host,
            Vercel processes technical request data, such as IP addresses, to deliver the site
            and protect it from abuse.
          </p>
          <p>
            Fonts, images, and the one video on the homepage are served from this site; nothing
            is loaded from Google Fonts, YouTube, or other third-party services when you view a
            page. There are no third-party embeds, social widgets, or ads.
          </p>
          <p>
            Links to ScoutHalo, X, LinkedIn, Instagram, and YouTube take you to those services,
            where their own privacy policies apply.
          </p>
        </>
      ),
    },
    {
      id: "contact-information",
      index: "05",
      title: "Contact information",
      body: (
        <p>
          If you email me at {mail}, I receive your email address and whatever you include in
          your message. I use it only to reply and continue the conversation. I don&apos;t add
          anyone to a mailing list, and I don&apos;t sell or share messages. Email to this address
          is handled by Google (Gmail), under Google&apos;s own privacy policy.
        </p>
      ),
    },
    {
      id: "retention",
      index: "06",
      title: "Data retention",
      body: (
        <p>
          Analytics data is kept by Vercel, in aggregate, under its own retention terms. Emails
          are kept for as long as they&apos;re useful for the conversation, and I&apos;ll delete
          yours if you ask.
        </p>
      ),
    },
    {
      id: "choices",
      index: "07",
      title: "Your choices and rights",
      body: (
        <>
          <p>
            Blocking the analytics scripts with your browser or a content blocker, or clearing
            the language cookie, doesn&apos;t affect how the site works.
          </p>
          <p>
            You can ask me what I hold from your emails, and ask me to correct or delete it.
            Depending on where you live, you may have additional rights under local law.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      index: "08",
      title: "Changes to this policy",
      body: (
        <p>
          If the way this site handles data changes (for example, if I add a newsletter),
          I&apos;ll update this page and the date at the top.
        </p>
      ),
    },
    {
      id: "questions",
      index: "09",
      title: "Contact",
      body: <p>Questions about this page, or about your data: {mail}.</p>,
    },
  ],
};

const es: PrivacyCopy = {
  meta: {
    title: "Privacidad | Facundo Franco",
    description:
      "Cómo maneja los datos facundofranco.com: sin cuentas, formularios ni cookies de seguimiento; solo analítica respetuosa con la privacidad, una preferencia de idioma opcional y email.",
  },
  eyebrow: "Legal",
  title: "Privacidad.",
  intro:
    "Este es mi sitio web personal. No tiene cuentas, formularios, newsletter ni publicidad, y no te rastrea. Esta página explica los pocos datos que intervienen al visitarlo.",
  sections: (mail) => [
    {
      id: "information",
      index: "01",
      title: "Información recopilada",
      body: (
        <p>
          No necesitas darme ningún dato personal para usar este sitio. La única información
          personal que recibo directamente es la que decidas enviarme por email.
        </p>
      ),
    },
    {
      id: "analytics",
      index: "02",
      title: "Analítica y datos básicos de uso",
      body: (
        <>
          <p>
            El sitio usa Vercel Web Analytics y Vercel Speed Insights para entender, de forma
            agregada, cómo se usa y qué tan rápido carga. Registran datos como las páginas
            visitadas, el sitio de origen, qué enlaces externos se siguen (como ScoutHalo o
            LinkedIn), el país aproximado y el tipo de dispositivo, navegador y sistema operativo,
            junto con métricas de rendimiento como los tiempos de carga.
          </p>
          <p>
            Según Vercel, Web Analytics no usa cookies, y los visitantes se identifican solo
            mediante un hash de la solicitud entrante que se descarta a las 24 horas. Yo veo cifras
            agregadas, no personas individuales.
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      index: "03",
      title: "Cookies y almacenamiento local",
      body: (
        <>
          <p>
            El sitio guarda una sola cookie, y solo cuando eliges un idioma o cierras el aviso de
            idioma. Se llama <code>lang</code>, guarda únicamente &ldquo;en&rdquo; o &ldquo;es&rdquo;
            durante un año, para que el sitio se abra en el idioma que elegiste y no vuelva a
            preguntar. Si cierras el aviso, guarda &ldquo;closed&rdquo; hasta que cierres el
            navegador. No se usa para nada más ni se comparte con nadie.
          </p>
          <p>
            La analítica no usa cookies, y el sitio no usa almacenamiento local ni otros tipos de
            almacenamiento del navegador. Por eso no hay un aviso de cookies.
          </p>
        </>
      ),
    },
    {
      id: "third-parties",
      index: "04",
      title: "Servicios de terceros",
      body: (
        <>
          <p>
            El sitio está alojado en Vercel, que también provee la analítica mencionada. Como
            cualquier proveedor de hosting, Vercel procesa datos técnicos de las solicitudes, como
            las direcciones IP, para servir el sitio y protegerlo de abusos.
          </p>
          <p>
            Las fuentes, las imágenes y el único video de la página de inicio se sirven desde este
            sitio; al ver una página no se carga nada desde Google Fonts, YouTube ni otros
            servicios de terceros. No hay contenido incrustado de terceros, widgets sociales ni
            anuncios.
          </p>
          <p>
            Los enlaces a ScoutHalo, X, LinkedIn, Instagram y YouTube te llevan a esos servicios,
            donde se aplican sus propias políticas de privacidad.
          </p>
        </>
      ),
    },
    {
      id: "contact-information",
      index: "05",
      title: "Datos de contacto",
      body: (
        <p>
          Si me escribes a {mail}, recibo tu dirección de email y lo que incluyas en tu mensaje.
          Lo uso solo para responderte y continuar la conversación. No agrego a nadie a listas de
          correo y no vendo ni comparto mensajes. El correo de esta dirección lo gestiona Google
          (Gmail), bajo su propia política de privacidad.
        </p>
      ),
    },
    {
      id: "retention",
      index: "06",
      title: "Conservación de datos",
      body: (
        <p>
          Vercel conserva los datos de analítica, de forma agregada, según sus propios plazos. Los
          emails se conservan mientras sean útiles para la conversación, y borraré el tuyo si me
          lo pides.
        </p>
      ),
    },
    {
      id: "choices",
      index: "07",
      title: "Tus opciones y derechos",
      body: (
        <>
          <p>
            Bloquear los scripts de analítica con tu navegador o con un bloqueador de contenido, o
            borrar la cookie de idioma, no afecta el funcionamiento del sitio.
          </p>
          <p>
            Puedes preguntarme qué datos tengo de tus emails y pedirme que los corrija o los borre.
            Según dónde vivas, puedes tener derechos adicionales bajo la ley local.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      index: "08",
      title: "Cambios en esta política",
      body: (
        <p>
          Si cambia la forma en que este sitio maneja los datos (por ejemplo, si agrego una
          newsletter), actualizaré esta página y la fecha de arriba.
        </p>
      ),
    },
    {
      id: "questions",
      index: "09",
      title: "Contacto",
      body: <p>Preguntas sobre esta página o sobre tus datos: {mail}.</p>,
    },
  ],
};

export const privacy: Localized<PrivacyCopy> = { en, es };
