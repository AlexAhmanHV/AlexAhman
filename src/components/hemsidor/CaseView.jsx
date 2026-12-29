import PageHero from "./PageHero";

const LABELS = {
  sv: {
    problem: "Problem",
    solution: "Lösning",
    decisions: "Tekniska beslut",
    stack: "Teknik",
    result: "Vad det visar",
    enlarge: "Förstora skärmbild",
  },
  en: {
    problem: "Problem",
    solution: "Solution",
    decisions: "Technical decisions",
    stack: "Tech",
    result: "What it shows",
    enlarge: "Enlarge screenshot",
  },
};

// Ett case, i båda spåren. ProjectCase äger texterna och lightboxen, children är avslutet.
export default function CaseView({ item, lang, image, band, shots, onOpenShot, lightbox, children }) {
  const t = LABELS[lang] || LABELS.sv;

  return (
    <>
      <PageHero title={item.title} lede={item.lede} image={image} band={band}>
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
            <h2>{t.problem}</h2>
            <p>{item.problem}</p>
            <h2>{t.solution}</h2>
            <p>{item.solution}</p>
          </div>

          <div className="hwShots">
            {shots.map((shot) => (
              <button
                key={shot.src}
                type="button"
                className={shot.portrait ? "isPortrait" : undefined}
                onClick={() => onOpenShot(shot)}
                aria-label={`${t.enlarge}: ${shot.alt}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.portrait ? 430 : 1280}
                  height="900"
                  loading="lazy"
                />
              </button>
            ))}
          </div>

          <div className="hwStory">
            <h2>{t.decisions}</h2>
            <ul>
              {item.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
            <h2>{t.stack}</h2>
            <p>{item.stack.join(", ")}</p>
            <h2>{t.result}</h2>
            <p>{item.result}</p>
          </div>
        </div>
      </section>

      {lightbox}

      {children}
    </>
  );
}
