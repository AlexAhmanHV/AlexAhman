import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Seo from "../Seo";
import EndCta from "../components/hemsidor/EndCta";
import Faq from "../components/hemsidor/Faq";
import { HEMSIDOR_EXAMPLES } from "../hemsidorExamples";

import { SITE_URL } from "../routes";
import { PACKAGES, formatKr } from "../packages";
import { hemsidorCasePath, pagePath } from "../paths";

const copy = {
  title: "Hemsida i Västervik för företag som vill synas bättre",
  lede:
    "Ett personligt alternativ till en webbyrå. Jag bygger hemsidor som är snabba, tydliga och lätta att uppdatera, och du pratar direkt med mig hela vägen.",
  examplesTitle: "Hemsidor jag byggt i Västerviks kommun",
  offerTitle: "Det här får du",
  offer: [
    [
      "En ny hemsida, eller en bättre version av den du har",
      "Jag bygger från grunden eller moderniserar en webbplats som känns gammal, är långsam eller svår att uppdatera.",
    ],
    [
      "Innehåll som dina kunder letar efter",
      "Vi planerar struktur och texter utifrån vad kunderna söker efter, så att de snabbt hittar rätt och kan höra av sig.",
    ],
    [
      "Bättre synlighet på Google",
      "Titlar, beskrivningar, sitemap och strukturerad data finns med från start. Du får också hjälp med Google Företagsprofil.",
    ],
    [
      "Snabb och tydlig i mobilen",
      "Sidan anpassas för mobilen och byggs för att ladda snabbt.",
    ],
    [
      "Lätt att hålla uppdaterad",
      "Behöver du ofta ändra nyheter, kalender eller öppettider får du ett adminläge. Jag hjälper även till med domän och hosting.",
    ],
  ],
  processTitle: "Du pratar med den som bygger",
  processText:
    "Jag heter Alexander Åhman och bor i Västervik. Vi kan träffas på plats eller ta allt digitalt.",
  process: [
    ["Behov och mål", "Vi går igenom målgrupp, innehåll och vad sidan ska leverera, och sätter en tidsplan för utkast och lansering."],
    ["Bygge", "Jag bygger lösningen och vi justerar löpande tills allt sitter."],
    ["Lansering", "Vi publicerar, följer upp och planerar vidareutveckling vid behov."],
  ],
  faqTitle: "Vanliga frågor om hemsida i Västervik",
  faq: [
    [
      "Är du en webbyrå?",
      "Nej, jag är en egen företagare i Västervik. På en webbyrå är det ofta flera personer inblandade, och det kan passa bra för stora projekt. Hos mig är det samma person som planerar, bygger och svarar när du hör av dig, till ett fast pris.",
    ],
    [
      "Kan du hjälpa både med ny hemsida och vidareutveckling?",
      "Ja. Jag kan både bygga en ny hemsida från grunden och hjälpa dig förbättra en befintlig webbplats i Västervik, till exempel med struktur, innehåll, prestanda eller teknisk SEO.",
    ],
    [
      "Passar det här bara små företag?",
      "Nej. Jag hjälper både mindre verksamheter och team som behöver avlastning i ett webbprojekt, särskilt när det behövs en bred utvecklare som kan tänka både innehåll, teknik och förvaltning.",
    ],
    [
      "Vad får jag för typ av lösning?",
      "Du får en snabb, modern och lättförvaltad webbplats med tydlig struktur, mobilanpassning och en teknisk grund som går att bygga vidare på över tid.",
    ],
    [
      "Kan jag uppdatera hemsidan själv?",
      "Ja, om du vill. Behöver du ofta lägga in nyheter, öppettider eller evenemang bygger jag ett enkelt adminläge, som för Ankarsrums Jaktskytteklubb. Ändras innehållet sällan kan jag sköta uppdateringarna åt dig.",
    ],
    [
      "Vem äger hemsidan och domänen?",
      "Du. Domänen registreras i ditt namn och du får tillgång till koden och kontona, så att du aldrig är låst till mig.",
    ],
    [
      "Hjälper du till med Google?",
      "Ja. Hemsidan byggs med teknisk SEO från start, och jag hjälper dig att sätta upp Google Företagsprofil och Search Console så att uppgifterna stämmer överallt.",
    ],
    [
      "Vad händer efter lanseringen?",
      "Vi följer upp hur sidan används och vad som behöver justeras. Jag finns kvar för ändringar och vidareutveckling när verksamheten förändras.",
    ],
    [
      "Jobbar du bara i Västervik?",
      "Jag bor i Västervik och hjälper gärna verksamheter i hela kommunen, från Gamleby till Ankarsrum. Vi kan träffas på plats eller ta allt digitalt, och jag tar även uppdrag utanför kommunen.",
    ],
  ],
  ctaTitle: "Vill du ha hjälp med hemsida i Västervik?",
  ctaText: "Skicka ett meddelande så tar vi ett första, enkelt samtal om vad du behöver och vilken lösning som passar bäst.",
};

export default function HemsidaVastervik() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Hemsida i Västervik",
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "City", name: "Västervik" },
    serviceType: "Webbutveckling och hemsidor",
    description:
      "Hjälp med hemsida i Västervik: ny hemsida, vidareutveckling, teknisk SEO, prestanda och struktur för företag som vill synas bättre online.",
    url: `${SITE_URL}${pagePath("hemsidor")}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <Seo
        lang="sv"
        pathname={pagePath("hemsidor")}
        title="Hemsida Västervik | Webbutveckling och hemsidor | Alexander Åhman"
        description="Behöver du en hemsida i Västervik? Ett personligt alternativ till en webbyrå: snabba hemsidor till fast pris för företag och föreningar."
        siteUrl={SITE_URL}
        svOnly
        image="/dela/hemsidor.jpg"
      />

      <section className="hwHero">
        <div className="hwInner">
          <h1>{copy.title}</h1>
          <div className="hwHeroRow">
            <div className="hwHeroText">
              <p>{copy.lede}</p>
              <div className="hwActions">
                <Link className="hwBtn isWarm" to={pagePath("hemsidorKontakt")}>
                  Ta kontakt
                </Link>
                <Link className="hwBtn isLine" to="#exempel">
                  Se exempel
                </Link>
              </div>
            </div>
            <div className="hwHeroShot">
              <img
                src="/projects/brod-och-deli/home.webp"
                alt="Startsidan för Bröd & Deli i Västervik"
                width="1280"
                height="900"
                fetchpriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="exempel" aria-labelledby="exempel-rubrik">
        {HEMSIDOR_EXAMPLES.map((example, index) => (
          <article className={`hwWork ${example.band}`} key={example.slug}>
            <div className="hwInner">
              {index === 0 ? (
                <h2 className="hwWorksTitle" id="exempel-rubrik">
                  {copy.examplesTitle}
                </h2>
              ) : null}
              <div className="hwWorkRow">
                <Link className="hwWorkShot" to={hemsidorCasePath(example.slug)} tabIndex={-1}>
                  <img
                    src={(example.detail ?? example.home).src}
                    alt={(example.detail ?? example.home).alt}
                    width="1280"
                    height="900"
                    loading="lazy"
                  />
                </Link>
                <div>
                  <h3>{example.title}</h3>
                  <p>{example.text}</p>
                  <div className="hwWorkLinks">
                    <Link className="hwLink" to={hemsidorCasePath(example.slug)} aria-label={`Läs caset om ${example.title}`}>
                      Läs caset
                    </Link>
                    <a
                      className="hwLink"
                      href={example.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Besök sajten ${example.title}`}
                    >
                      Besök sajten
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="hwBlock">
        <div className="hwInner">
          <h2>{copy.offerTitle}</h2>
          <ul className="hwRows">
            {copy.offer.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hwBlock hwMe">
        <div className="hwInner hwMeRow">
          <img src="/Alex-680.jpg" alt="Alexander Åhman" loading="lazy" />
          <div>
            <h2>{copy.processTitle}</h2>
            <p>{copy.processText}</p>
            <ol className="hwSteps">
              {copy.process.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="hwBlock">
        <div className="hwInner">
          <h2>Paket med fast pris</h2>
          <ul className="hwPrices">
            {PACKAGES.map((p) => (
              <li key={p.id}>
                <h3>{p.name}</h3>
                <strong className="hwPrice">
                  <span className="hwPriceFrom">från</span> {formatKr(p.price)}
                </strong>
                <p>{p.fit}</p>
              </li>
            ))}
          </ul>
          <Link className="hwBtn isDark" to={pagePath("hemsidorPriser")}>
            Se paket och priser
          </Link>
          <p className="hwPriceNote">
            Ingen moms tillkommer. Drift och underhåll väljer ni till om ni vill.{" "}
            <Link className="hwLink" to={pagePath("hemsidorGuideKostnad")}>
              Läs vad en hemsida kostar i Västervik
            </Link>
          </p>
        </div>
      </section>

      <Faq title={copy.faqTitle} items={copy.faq} />

      <EndCta
        title={copy.ctaTitle}
        text={copy.ctaText}
        secondaryTo={pagePath("hemsidorPriser")}
        secondaryLabel="Se paket och priser"
      >
        <Link className="hwLink" to={pagePath("devOm")}>
          Läs om utvecklaren
        </Link>
        <Link className="hwLink" to={pagePath("hemsidorGuide")}>
          Guide: vad hemsidan ska innehålla
        </Link>
      </EndCta>
    </>
  );
}
