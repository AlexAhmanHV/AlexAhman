import Seo from "../Seo";
import EndCta from "../components/hemsidor/EndCta";
import { pagePath } from "../paths";

import { SITE_URL } from "../routes";

const copy = {
  sv: {
    title: "Jag är utvecklaren som gärna börjar i det röriga",
    intro:
      "Jag heter Alexander Åhman och bygger digitala system från Västervik. Min styrka är att snabbt förstå vad som behöver fungera, göra tekniken begriplig och få fram en körbar version som går att förbättra.",
    principlesTitle: "Det här brukar vara mitt bidrag i ett team",
    principles: [
      {
        title: "Jag översätter otydliga behov till byggbara delar",
        text: "Jag ställer hellre en extra fråga tidigt än bygger vidare på ett antagande som blir dyrt senare.",
      },
      {
        title: "Jag rör mig mellan gränssnitt och backend",
        text: "Jag gillar att förstå hela kedjan: vad användaren gör, vilka regler som styr, hur datan sparas och hur systemet ska drivas.",
      },
      {
        title: "Jag prioriterar första fungerande versionen",
        text: "Den ska vara liten nog att få klar, men seriös nog att visa om riktningen håller.",
      },
      {
        title: "Jag lämnar efter mig kod som går att fortsätta på",
        text: "Namn, struktur, felhantering och små tekniska beslut spelar roll när nästa person ska förstå systemet.",
      },
    ],
    toolsTitle: "Teknik jag ofta arbetar med",
    tools: ["React", "TypeScript", "JavaScript", "Laravel", "PHP", "PostgreSQL", "SQL", "Python", "GitHub Actions", "Vite"],
    ctaTitle: "Vill du se vad jag har byggt?",
    ctaText: "Börja med projekten. Där syns hur jag tänker kring bokningslogik, dataflöden och publika webbupplevelser.",
    ctaPrimary: "Se projekt",
    ctaSecondary: "Kontakta mig",
  },

  en: {
    title: "I am the developer who is comfortable starting in the messy part",
    intro:
      "My name is Alexander Ahman and I build digital systems from Västervik. My strength is understanding what needs to work, making the technical direction clear, and getting a runnable version into shape.",
    principlesTitle: "What I usually contribute to a team",
    principles: [
      {
        title: "I turn unclear needs into buildable parts",
        text: "I would rather ask one more question early than keep building on an assumption that gets expensive later.",
      },
      {
        title: "I move between interface and backend",
        text: "I like understanding the full chain: what the user does, which rules apply, how data is stored, and how the system is operated.",
      },
      {
        title: "I prioritize the first working version",
        text: "It should be small enough to finish, but serious enough to show whether the direction holds.",
      },
      {
        title: "I leave behind code that can be continued",
        text: "Names, structure, error handling, and small technical decisions matter when the next person needs to understand the system.",
      },
    ],
    toolsTitle: "Technology I often work with",
    tools: ["React", "TypeScript", "JavaScript", "Laravel", "PHP", "PostgreSQL", "SQL", "Python", "GitHub Actions", "Vite"],
    ctaTitle: "Want to see what I have built?",
    ctaText: "Start with the projects. They show how I think about booking logic, data flows, and public web experiences.",
    ctaPrimary: "View projects",
    ctaSecondary: "Contact me",
  },
};

export default function About({ lang }) {
  const t = copy[lang] || copy.sv;
  const pathname = pagePath("devOm", lang);

  const seoTitle = lang === "en" ? "About Alexander Ahman, software developer and consultant" : "Om Alexander Åhman, systemutvecklare och konsult i Västervik";

  const seoDescription =
    lang === "en"
      ? "About Alexander Ahman, a software developer and consultant in Västervik focused on product-facing systems, React, Laravel, APIs, data, and practical delivery."
      : "Om Alexander Åhman, systemutvecklare och konsult i Västervik med fokus på produktnära system, React, Laravel, API:er, data och praktisk leverans.";

  return (
    <>
      <Seo
        lang={lang === "en" ? "en" : "sv"}
        pathname={pathname}
        title={seoTitle}
        description={seoDescription}
        siteUrl={SITE_URL}
      />

      <header className="hwHero hwAbout">
        <div className="hwInner hwAboutRow">
          <div>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
          </div>
          <img
            src="/Alex-680.jpg"
            srcSet="/Alex-340.jpg 340w, /Alex-680.jpg 680w, /Alex-1200.jpg 1200w"
            sizes="(max-width: 860px) 100vw, 520px"
            alt="Alexander Åhman"
            width="680"
            height="831"
          />
        </div>
      </header>

      <section className="hwBlock">
        <div className="hwInner">
          <h2>{t.principlesTitle}</h2>
          <ul className="hwRows">
            {t.principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hwBlock hwMe">
        <div className="hwInner">
          <h2>{t.toolsTitle}</h2>
          <p className="hwTools">{t.tools.join(", ")}</p>
        </div>
      </section>

      <EndCta
        title={t.ctaTitle}
        text={t.ctaText}
        primaryTo={pagePath("devProjekt", lang)}
        primaryLabel={t.ctaPrimary}
        secondaryTo={pagePath("devKontakt", lang)}
        secondaryLabel={t.ctaSecondary}
      />
    </>
  );
}
