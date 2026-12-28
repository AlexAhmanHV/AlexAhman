import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Seo from "../Seo";
import { SITE_URL } from "../routes";
import EndCta from "./hemsidor/EndCta";
import PageHero from "./hemsidor/PageHero";

// Artikelmall för guiderna under /hemsidor/guide. Huvudguiden lägger till bild,
// kortversion och egna avsnitt (children) före "Läs också".
export default function GuideArticle({
  path,
  published,
  modified,
  copy,
  image,
  shareImage,
  summary,
  sections,
  children,
  relatedTitle = "Läs också",
  related,
  cta,
}) {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: copy.title,
    description: copy.seoDescription,
    inLanguage: "sv",
    datePublished: published,
    dateModified: modified ?? published,
    ...(shareImage ? { image: `${SITE_URL}${shareImage}` } : {}),
    mainEntityOfPage: `${SITE_URL}${path}`,
    author: { "@type": "Person", name: "Alexander Åhman", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` },
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
      </Helmet>

      <Seo
        lang="sv"
        pathname={path}
        title={copy.seoTitle}
        description={copy.seoDescription}
        siteUrl={SITE_URL}
        svOnly
        image={shareImage}
        type="article"
      />

      <article>
        <PageHero title={copy.title} lede={copy.lede} note={copy.byline} image={image} />

        {summary}

        <div className="hwInner hwGuide">
          {sections.map((s) => (
            <section className="hwGuideSection" id={s.id} key={s.id}>
              <h2>{s.title}</h2>
              <div>
                {s.rule ? <p className="hwRule">{s.rule.text}</p> : null}
                {s.paras.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list ? (
                  <ul className="hwPlain">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {s.points ? (
                  <dl className="hwPoints">
                    {s.points.map(([term, text]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {s.after ? <p>{s.after}</p> : null}
                {s.afterLink ? (
                  <a className="hwLink" href={s.afterLink.href}>
                    {s.afterLink.label}
                  </a>
                ) : null}
              </div>
            </section>
          ))}

          {children}

          <section className="hwGuideSection">
            <h2>{relatedTitle}</h2>
            <ul className="hwPlain">
              {related.map((r) => (
                <li key={r.to}>
                  <Link className="hwLink" to={r.to}>
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <EndCta {...cta} />
    </>
  );
}
