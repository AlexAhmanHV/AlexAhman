import { Link } from "react-router-dom";
import { pagePath } from "../../paths";

// Färgat avslut: orange i hemsidespåret, grönt i utvecklarspåret (.hwDev).
export default function EndCta({ title, text, primaryTo = pagePath("hemsidorKontakt"), primaryLabel = "Ta kontakt", secondaryTo, secondaryLabel, children }) {
  return (
    <section className="hwBlock hwEnd">
      <div className="hwInner">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="hwActions">
          <Link className="hwBtn isDark" to={primaryTo}>
            {primaryLabel}
          </Link>
          <Link className="hwBtn isLine" to={secondaryTo}>
            {secondaryLabel}
          </Link>
        </div>
        {children ? <div className="hwMore">{children}</div> : null}
      </div>
    </section>
  );
}
