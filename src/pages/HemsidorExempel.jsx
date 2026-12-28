import { Link } from "react-router-dom";
import Seo from "../Seo";
import EndCta from "../components/hemsidor/EndCta";
import PageHero from "../components/hemsidor/PageHero";
import { HEMSIDOR_EXAMPLES } from "../hemsidorExamples";
import { PACKAGES } from "../packages";
import { PROJECT_CARDS } from "../projectCards";
import { hemsidorCasePath, pagePath } from "../paths";

import { SITE_URL } from "../routes";

const problemFor = (slug) => PROJECT_CARDS.sv.find((card) => card.slug === slug).problem;

const DEMO_IMAGES = {
  start: "/split/snickare-desktop.webp",
  foretag: "/split/cafe-desktop.webp",
  admin: "/split/forening-desktop.webp",
};

const demos = [
  ...PACKAGES.map((p) => ({ name: p.name, text: p.fit, ...p.demo, image: DEMO_IMAGES[p.id] })),
  {
    name: "Webbutik",
    text: "För butiken som vill sälja på nätet: varianter, lager, kassa och admin.",
    label: "Se exempel: Tidvatten Golf",
    href: "/exempel/golfbutik/",
    image: "/split/golfbutik-desktop.webp",
  },
];

export default function HemsidorExempel() {
  return (
    <>
      <Seo
        lang="sv"
        pathname={pagePath("hemsidorExempel")}
        title="Exempel på hemsidor | Alexander Åhman"
        description="Hemsidor jag byggt för företag och föreningar i Västerviks kommun, och exempelsajter för varje paket: hantverkare, café, förening med adminläge och webbutik."
        siteUrl={SITE_URL}
        image="/dela/hemsidor.jpg"
      />

      <PageHero
        title="Hemsidor jag byggt i Västerviks kommun"
        lede="Riktiga hemsidor för lokala kunder, och exempelsajter som visar vad du får i varje paket."
      />

      {HEMSIDOR_EXAMPLES.map((example) => (
        <article className={`hwWork hwWorkWide ${example.band}`} key={example.slug}>
          <div className="hwInner">
            <Link className="hwWorkShot" to={hemsidorCasePath(example.slug)} tabIndex={-1}>
              <img src={example.home.src} alt={example.home.alt} width="1280" height="900" />
            </Link>
            <div className="hwWorkText">
              <h2>{example.title}</h2>
              <div>
                <p>{problemFor(example.slug)}</p>
                <p>{example.text}</p>
                <div className="hwWorkLinks">
                  <Link
                    className="hwLink"
                    to={hemsidorCasePath(example.slug)}
                    aria-label={`Läs caset om ${example.title}`}
                  >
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

      <section className="hwBlock">
        <div className="hwInner">
          <h2>Exempelsajter för paketen</h2>
          <p className="hwIntro">
            Exemplen är påhittade verksamheter med bilder från Unsplash. Riktiga kunder får sina egna bilder.
          </p>
          <ul className="hwDemos">
            {demos.map((demo) => (
              <li key={demo.name}>
                <a className="hwWorkShot" href={demo.href} tabIndex={-1} aria-hidden="true">
                  <img src={demo.image} alt="" width="1200" height="800" loading="lazy" />
                </a>
                <h3>{demo.name}</h3>
                <p>{demo.text}</p>
                <a className="hwLink" href={demo.href}>
                  {demo.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EndCta
        title="Vill du ha en hemsida som passar din verksamhet?"
        text="Berätta vad du gör och vad kunderna behöver hitta. Jag återkommer med ett förslag på upplägg."
        secondaryTo={pagePath("hemsidorPriser")}
        secondaryLabel="Se paket och priser"
      />
    </>
  );
}
