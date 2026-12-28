import { Link } from "react-router-dom";
import { HEMSIDOR_EXAMPLES } from "../../hemsidorExamples";
import { pagePath } from "../../paths";
import EndCta from "./EndCta";
import PageHero from "./PageHero";

// Caset i hemsidespåret. Texterna kommer från ProjectCase, som också äger lightboxen.
export default function CaseView({ item, slug, onOpenShot, lightbox }) {
  const example = HEMSIDOR_EXAMPLES.find((e) => e.slug === slug);

  return (
    <>
      <PageHero title={item.title} lede={item.lede} image={example.home} band={example.band}>
        <div className="hwActions">
          <a className="hwBtn isPaper" href={item.href} target="_blank" rel="noreferrer">
            {item.linkText}
          </a>
          {item.secondaryHref ? (
            <a className="hwBtn isLine" href={item.secondaryHref} target="_blank" rel="noreferrer">
              {item.secondaryLinkText}
            </a>
          ) : null}
        </div>
      </PageHero>

      <section className="hwBlock">
        <div className="hwInner">
          <div className="hwStory">
            <h2>Problem</h2>
            <p>{item.problem}</p>
            <h2>Lösning</h2>
            <p>{item.solution}</p>
          </div>

          <div className="hwShots">
            {item.screenshots.slice(1).map((shot) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => onOpenShot(shot)}
                aria-label={`Förstora skärmbild: ${shot.alt}`}
              >
                <img src={shot.src} alt={shot.alt} width="1280" height="900" loading="lazy" />
              </button>
            ))}
          </div>

          <div className="hwStory">
            <h2>Tekniska beslut</h2>
            <ul>
              {item.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
            <h2>Teknik</h2>
            <p>{item.stack.join(", ")}</p>
            <h2>Vad det visar</h2>
            <p>{item.result}</p>
          </div>
        </div>
      </section>

      {lightbox}

      <EndCta
        title="Vill du ha en hemsida som passar din verksamhet?"
        text="Berätta vad du gör och vad kunderna behöver hitta. Jag återkommer med ett förslag på upplägg."
        secondaryTo={pagePath("hemsidorPriser")}
        secondaryLabel="Se paket och priser"
      >
        <Link className="hwLink" to={pagePath("hemsidorExempel")}>
          Alla exempel
        </Link>
      </EndCta>
    </>
  );
}
