import { Link } from "react-router-dom";
import Seo from "../Seo";
import EndCta from "../components/hemsidor/EndCta";
import PageHero from "../components/hemsidor/PageHero";
import { DEV_WORK } from "../devWork";
import { PROJECT_CARDS } from "../projectCards";
import { DEV_CASES, devCasePath, pagePath } from "../paths";

import { SITE_URL } from "../routes";

const copy = {
  sv: {
    title: "Projekt som visar systemtänk i praktiken",
    lede:
      `${DEV_CASES.length} leveranser där värdet sitter i mer än ytan: bokningslogik, datapipelines, innehållsflöden, drift och gränssnitt som går att använda.`,
    ctaTitle: "Vill du se hur ditt projekt skulle brytas ner?",
    ctaText:
      "Skicka nuläge, mål och det som är oklart. Jag återkommer med ett konkret första steg och vad som bör byggas först.",
    ctaPrimary: "Kontakta mig",
    ctaSecondary: "Se tjänster",
    readCase: "Läs caset",
  },
  en: {
    title: "Projects that show systems thinking in practice",
    lede:
      `${DEV_CASES.length} deliveries where the value is more than the surface: booking logic, data pipelines, content flows, deployment, and interfaces people can use.`,
    ctaTitle: "Want to see how your project would be broken down?",
    ctaText:
      "Send the current state, goal, and what is unclear. I will respond with a concrete first step and what should be built first.",
    ctaPrimary: "Contact me",
    ctaSecondary: "View services",
    readCase: "Read the case",
  },
};

export default function Projects({ lang }) {
  const t = copy[lang] || copy.sv;
  const pathname = pagePath("devProjekt", lang);
  // Samma ordning som DEV_CASES, så att listan börjar med projekten från startsidan.
  const cards = PROJECT_CARDS[lang] || PROJECT_CARDS.sv;
  const items = DEV_CASES.map((slug) => cards.find((card) => card.slug === slug));

  const seoTitle =
    lang === "en"
      ? "Projects | Case Studies | Alexander Ahman"
      : "Projekt | Case | Alexander Åhman";

  const seoDescription =
    lang === "en"
      ? "Selected full-stack project work covering booking systems, data pipelines, React interfaces, Laravel, PostgreSQL, Python, and deployment."
      : "Utvalda fullstackprojekt inom bokningssystem, datapipelines, React-gränssnitt, Laravel, PostgreSQL, Python och drift.";

  return (
    <>
      <Seo
        lang={lang === "en" ? "en" : "sv"}
        pathname={pathname}
        title={seoTitle}
        description={seoDescription}
        siteUrl={SITE_URL}
      />

      <PageHero title={t.title} lede={t.lede} />

      <section className="hwBlock">
        <div className="hwInner">
          <ul className="hwIndex">
            {items.map((item) => {
              const { list: image } = DEV_WORK[item.slug];
              return (
                <li key={item.slug} className={DEV_WORK[item.slug].band}>
                  <Link className="hwWorkShot" to={devCasePath(item.slug, lang)} tabIndex={-1} aria-hidden="true">
                    <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" />
                  </Link>
                  <div>
                    <h2>{item.title}</h2>
                    <p>{item.solution}</p>
                    <p className="hwStack">{item.stack.join(", ")}</p>
                    <div className="hwWorkLinks">
                      <Link className="hwLink" to={devCasePath(item.slug, lang)} aria-label={`${t.readCase}: ${item.title}`}>
                        {t.readCase}
                      </Link>
                      {item.href ? (
                        <a className="hwLink" href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.linkText}: ${item.title}`}>
                          {item.linkText}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <EndCta
        title={t.ctaTitle}
        text={t.ctaText}
        primaryTo={pagePath("devKontakt", lang)}
        primaryLabel={t.ctaPrimary}
        secondaryTo={pagePath("dev", lang)}
        secondaryLabel={t.ctaSecondary}
      />
    </>
  );
}
