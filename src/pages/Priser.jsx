import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Seo from "../Seo";
import EndCta from "../components/hemsidor/EndCta";
import Faq from "../components/hemsidor/Faq";
import PageHero from "../components/hemsidor/PageHero";
import { SITE_URL } from "../routes";
import { HOSTING, PACKAGES, formatKr } from "../packages";
import { pagePath } from "../paths";

const PATH = pagePath("hemsidorPriser");

const faq = [
  [
    "Vad betyder ”från”?",
    "Priset gäller paketet så som det beskrivs här. Behöver ni något mer, till exempel fler sidor eller en engelsk version, får ni ett fast pris i offerten innan jag börjar.",
  ],
  [
    "Varför tillkommer ingen moms?",
    "Jag driver en momsbefriad enskild firma, så priset är slutpriset. Det gäller även för föreningar och företag som inte kan dra av moms.",
  ],
  [
    "Har du F-skatt?",
    "Ja, jag är godkänd för F-skatt. Ni betalar bara fakturan och behöver inte dra skatt eller betala arbetsgivaravgifter på den.",
  ],
  [
    "Vem äger hemsidan och domänen?",
    "Ni. Domänen registreras i ert namn och ni får tillgång till koden och kontona, så att ni aldrig är låsta till mig.",
  ],
  [
    "Måste vi ha driften hos dig?",
    "Nej. Driftavtalet är frivilligt, men då slipper ni tänka på hosting, säkerhetskopior och uppdateringar.",
  ],
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Hemsidor för företag och föreningar i Västervik",
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: { "@type": "City", name: "Västervik" },
  serviceType: "Webbutveckling och hemsidor",
  url: `${SITE_URL}${PATH}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hemsidepaket",
    itemListElement: PACKAGES.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: `${p.fit} ${p.includes.join(", ")}.`,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: p.price,
        priceCurrency: "SEK",
        valueAddedTaxIncluded: true,
      },
    })),
  },
};

export default function Priser() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
      </Helmet>

      <Seo
        lang="sv"
        pathname={PATH}
        title="Paket och priser för hemsida i Västervik | Alexander Åhman"
        description={`Hemsida för företag och föreningar i Västervik från ${formatKr(PACKAGES[0].price)}. Tre paket med fast pris, ingen moms tillkommer. Drift och underhåll från ${formatKr(HOSTING[0].price)}/mån.`}
        siteUrl={SITE_URL}
        svOnly
        image="/dela/priser.jpg"
      />

      <PageHero
        title="Paket och priser"
        lede="Tre paket med fast pris för företag och föreningar i Västervik med omnejd, och webbutik efter offert. Ingen moms tillkommer."
      />

      <section className="hwBlock">
        <div className="hwInner">
          {PACKAGES.map((p) => (
            <article className={`hwPack${p.featured ? " isFeatured" : ""}`} key={p.id}>
              <div>
                <h2>{p.name}</h2>
                {p.featured ? <p className="hwPackTag">Vanligast</p> : null}
                <p>{p.fit}</p>
              </div>
              <ul className="hwPlain">
                {p.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div>
                <p className="hwPrice">
                  <span className="hwPriceFrom">från</span> {formatKr(p.price)}
                </p>
                <p>Leverans {p.delivery}</p>
                <div className="hwActions">
                  <Link className={`hwBtn ${p.featured ? "isWarm" : "isDark"}`} to={pagePath("hemsidorKontakt")}>
                    Välj {p.name}
                  </Link>
                  <a className="hwBtn isLine" href={p.demo.href} aria-label={p.demo.label}>
                    Se exempel
                  </a>
                </div>
              </div>
            </article>
          ))}
          <article className="hwPack">
            <div>
              <h2>Webbutik</h2>
              <p>För butiken som vill sälja på nätet.</p>
            </div>
            <ul className="hwPlain">
              <li>Sortiment med varianter, till exempel storlek och färg</li>
              <li>Lagersaldo per variant och reapriser</li>
              <li>Varukorg, rabattkoder och kassa</li>
              <li>Admin där ni ser ordrar och sköter lager och priser</li>
            </ul>
            <div>
              <p className="hwPrice">Offert</p>
              <p>Pris och leverans efter vad ni behöver</p>
              <div className="hwActions">
                <Link className="hwBtn isDark" to={pagePath("hemsidorKontakt")}>
                  Be om offert
                </Link>
                <a className="hwBtn isLine" href="/exempel/golfbutik/" aria-label="Se exempel: Tidvatten Golf">
                  Se exempel
                </a>
              </div>
            </div>
          </article>
          <p className="hwNote">
            Exemplen är påhittade verksamheter med bilder från Unsplash. Riktiga kunder får sina egna bilder.
          </p>
        </div>
      </section>

      <section className="hwBlock hwMe" aria-labelledby="drift">
        <div className="hwInner">
          <h2 id="drift">Drift och underhåll</h2>
          <p className="hwIntro">Vill ni slippa tänka på tekniken efter lanseringen? Välj ett driftavtal per månad.</p>
          <ul className="hwRows">
            {HOSTING.map((h) => (
              <li key={h.name}>
                <h3>
                  {h.name}, från {formatKr(h.price)}/mån
                </h3>
                <p>{h.includes}</p>
              </li>
            ))}
          </ul>
          <p className="hwNote">
            Sidor med inloggning kräver server och databas, så där blir driften lite dyrare. Domänen betalar ni själva,
            oftast 100–250 kr per år.
          </p>
        </div>
      </section>

      <Faq title="Vanliga frågor om priserna" items={faq} />

      <EndCta
        title="Osäker på vad ni behöver?"
        text="Jag tittar gratis på er nuvarande hemsida i 15 minuter och säger vad jag skulle förbättra, oavsett om ni anlitar mig eller inte."
        primaryLabel="Boka en gratis genomgång"
        secondaryTo={pagePath("hemsidor")}
        secondaryLabel="Så jobbar jag"
      />
    </>
  );
}
