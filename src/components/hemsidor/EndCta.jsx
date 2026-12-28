import { Link } from "react-router-dom";
import { pagePath } from "../../paths";

// Orange avslut, samma på alla sidor i hemsidespåret.
export default function EndCta({ title, text, primaryLabel = "Ta kontakt", secondaryTo, secondaryLabel, children }) {
  return (
    <section className="hwBlock hwEnd">
      <div className="hwInner">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="hwActions">
          <Link className="hwBtn isDark" to={pagePath("hemsidorKontakt")}>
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
