import { Link } from "react-router-dom";
import { BUSINESS } from "../../business";
import { pagePath } from "../../paths";

// Kontaktsidan i hemsidespåret. Contact äger texterna och skickar formuläret.
export default function ContactView({ t, bookingUrl, formAction, status, isSubmitting, onSubmit }) {
  return (
    <>
      <section className="hwHero hwContact">
        <div className="hwInner hwContactRow">
          <div>
            <h1>{t.title}</h1>
            <p className="hwContactLede">{t.lede}</p>
            <p className="hwContactWays">
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              <a href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phone}</a>
            </p>
            {bookingUrl ? (
              <a className="hwBtn isLine" href={bookingUrl} target="_blank" rel="noreferrer">
                {t.bookingCta}
              </a>
            ) : null}
          </div>

          <form className="hwForm" action={formAction} method="POST" onSubmit={onSubmit}>
            <h2>{t.formTitle}</h2>
            <input type="hidden" name="spår" value="hemsidor" />
            <label htmlFor="contact-name">{t.name}</label>
            <input id="contact-name" name="name" autoComplete="name" required />
            <label htmlFor="contact-email">E-post</label>
            <input id="contact-email" type="email" name="email" autoComplete="email" required />
            <label htmlFor="contact-message">{t.message}</label>
            <textarea id="contact-message" name="message" rows="6" required />
            {status.text ? (
              <p className={`hwFormStatus ${status.type === "success" ? "isSuccess" : "isError"}`} role="status">
                {status.text}
              </p>
            ) : null}
            <button className="hwBtn isWarm" type="submit" disabled={isSubmitting}>
              {isSubmitting ? t.sending : t.button}
            </button>
          </form>
        </div>
      </section>

      <section className="hwBlock">
        <div className="hwInner hwMeRow">
          <img
            src="/Alex-680.jpg"
            srcSet="/Alex-340.jpg 340w, /Alex-680.jpg 680w, /Alex-1200.jpg 1200w"
            sizes="(max-width: 860px) 100vw, 560px"
            alt={t.photoAlt}
            width="680"
            height="831"
            loading="lazy"
          />
          <div>
            <h2>{t.fitTitle}</h2>
            <ul className="hwPlain">
              {t.fitItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="hwNote">
              Första samtalet tar 15–20 minuter och är kostnadsfritt. Jag finns i Västervik och jobbar även på distans.
            </p>
            <div className="hwMore">
              <Link className="hwLink" to={pagePath("hemsidorPriser")}>
                Priser
              </Link>
              <Link className="hwLink" to={pagePath("hemsidorExempel")}>
                Exempel
              </Link>
              <Link className="hwLink" to={pagePath("hemsidorGuide")}>
                Guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
