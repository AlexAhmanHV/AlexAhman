import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Seo from "../Seo";
import Faq from "../components/hemsidor/Faq";
import EndCta from "../components/hemsidor/EndCta";
import { DEV_WORK } from "../devWork";
import { devCasePath, pagePath } from "../paths";

import { SITE_URL } from "../routes";
const BOOKING_URL = import.meta.env.VITE_BOOKING_URL || "";

// Startsidan för utvecklarspåret. Samma formspråk som /hemsidor (hemsidor.css),
// med startsidans gröna färg via .hwDev i TrackLayout.
const copy = {
  sv: {
    headline: "Systemutvecklare och konsult som bygger webbappar och automation.",
    lede:
      "Jag är fullstackutvecklare i Västervik. Du kan anlita mig som konsult för ett avgränsat projekt eller som förstärkning i teamet, på plats i närområdet eller på distans.",
    heroAlt: "Bokningssidan för Golfbaren, en demoverksamhet i bokningssystemet VenueFlow",
    ctaPrimary: "Kontakta mig",
    ctaSecondary: "Se projekt",
    ctaBook: "Boka första samtal",
    workTitle: "System jag har byggt",
    work: [
      {
        slug: "venueflow",
        title: "VenueFlow, ett bokningssystem",
        facts: [
          ["Gästen", "Bokar aktivitet och tid utan att skapa konto."],
          ["Reglerna", "Servern stoppar bokningar som krockar, och varje roll ser bara sitt."],
          ["Personalen", "Ser på golvplanen vad som är ledigt och flyttar bokningar."],
        ],
        alt: "Personalens golvplan i VenueFlow, där bord och banor är färgade efter beläggning",
        href: "https://venueflow-wjh1.onrender.com/",
      },
      {
        slug: "fx-monitor",
        title: "FX Monitor, valutakurser som uppdaterar sig själva",
        text: "Ett Python-flöde hämtar kurser från ECB och publicerar dem enligt schema. Gränssnittet är byggt i React och TypeScript, och lösningen behöver ingen egen server.",
        alt: "FX Monitor med nyckeltal och kurshistorik för euro mot svenska kronor",
        href: "https://fx-monitor-tlpr.onrender.com",
      },
      {
        slug: "fairway",
        title: "Fairway, golfstatistik med AI",
        text: "Golfaren loggar rundan hål för hål eller läser in en skärmbild. AI:n ger förslag på vad som är värt att träna på, och API-nyckeln stannar på servern.",
        alt: "Statistiksidan i Fairway med snittscore och resultat över tid",
        href: "https://golf-scorecard-ok6r.onrender.com/",
      },
    ],
    readCase: "Läs caset",
    openApp: "Öppna appen",
    allWork: "Se alla projekt",
    servicesTitle: "Det här kan jag bygga åt er",
    services: [
      ["Webbappar och gränssnitt", "Interna verktyg och publika tjänster som är snabba, begripliga och går att bygga vidare på. Oftast i React och TypeScript."],
      ["Backend, API och affärslogik", "Datamodeller, behörigheter, bokningar och integrationer som går att testa och förvalta. Oftast i Laravel och PostgreSQL."],
      ["Dataflöden och automation", "Data som hämtas, bearbetas och publiceras enligt schema, utan onödigt tung drift. Oftast i Python och GitHub Actions."],
    ],
    consultingTitle: "Så kan ni anlita mig som konsult",
    consultingLede:
      "Jag har eget företag och är godkänd för F-skatt. Ni pratar direkt med den som gör jobbet, och vi bestämmer omfattning och pris innan jag börjar.",
    consulting: [
      ["Avgränsat projekt", "Ni har något som ska byggas: en webbapp, ett internt verktyg, en integration eller en automation. Jag tar det från behov till driftsatt lösning."],
      ["Förstärkning i teamet", "Ni har redan utvecklare men behöver mer kapacitet. Jag arbetar i er kodbas och på ert sätt, i både frontend och backend."],
      ["Teknisk genomgång", "Ni vill ha en andra åsikt om ett befintligt system eller en idé. Ni får risker, prioriteringar och ett förslag på nästa steg."],
    ],
    howTitle: "Så jobbar jag",
    how: [
      ["Läs nuläget", "Jag börjar med användarflöde, datakällor, begränsningar och vad som redan finns. Det sparar tid senare."],
      ["Gör det körbart", "Jag prioriterar en version som fungerar på riktigt framför en stor plan som aldrig möter användare."],
      ["Skriv för nästa person", "Kod, namn, struktur och små anteckningar ska göra det lätt för mig eller någon annan att fortsätta."],
      ["Var tydlig med tradeoffs", "Jag säger vad som är snabbt, vad som är robust och vad som behöver vänta. Det gör beslut enklare."],
    ],
    faqTitle: "Vanliga frågor om konsultuppdrag",
    faq: [
      ["Tar du uppdrag utanför Västervik?", "Ja. Jag utgår från Västervik och kan arbeta på plats i trakten, till exempel i Vimmerby, Oskarshamn och Kalmar. På distans tar jag uppdrag i hela Sverige."],
      ["Vilken teknik arbetar du med?", "Mest React och TypeScript i frontend, Laravel och PHP i backend, PostgreSQL för data och Python för dataflöden och automation."],
      ["Är du IT-konsult för support och drift också?", "Nej, jag är konsult inom systemutveckling. Jag bygger och vidareutvecklar system, men tar inte hand om datorer, nätverk eller användarsupport."],
      ["Kan du ta över ett system som någon annan har byggt?", "Ofta, ja. Jag börjar med att gå igenom koden och hur systemet körs, och säger sedan vad som är rimligt att göra."],
    ],
    finalTitle: "Behöver ni en systemutvecklare på konsultbasis?",
    finalText:
      "Skicka ett meddelande med nuläge, mål och vad som skaver. Jag återkommer med ett konkret nästa steg.",
    about: "Läs om mig",
  },

  en: {
    headline: "Software developer and consultant building web apps and automations.",
    lede:
      "I am a full-stack developer in Västervik, Sweden. You can hire me as a consultant for a defined project or as an extra developer on your team, on site in the area or remotely.",
    heroAlt: "Booking page for Golfbaren, a demo venue in the VenueFlow booking system",
    ctaPrimary: "Contact me",
    ctaSecondary: "View projects",
    ctaBook: "Book intro call",
    workTitle: "Systems I have built",
    work: [
      {
        slug: "venueflow",
        title: "VenueFlow, a booking system",
        facts: [
          ["The guest", "Books an activity and a time without creating an account."],
          ["The rules", "The server stops conflicting bookings, and each role only sees its own part."],
          ["The staff", "See what is free on the floor plan and move bookings."],
        ],
        alt: "Staff floor plan in VenueFlow, with tables and lanes colored by occupancy",
        href: "https://venueflow-wjh1.onrender.com/",
      },
      {
        slug: "fx-monitor",
        title: "FX Monitor, exchange rates that update themselves",
        text: "A Python pipeline fetches rates from the ECB and publishes them on a schedule. The interface is built in React and TypeScript, and the solution needs no server of its own.",
        alt: "FX Monitor with key figures and rate history for euro against Swedish krona",
        href: "https://fx-monitor-tlpr.onrender.com",
      },
      {
        slug: "fairway",
        title: "Fairway, golf statistics with AI",
        text: "Golfers log the round hole by hole or import a screenshot. The AI suggests what is worth practicing, and the API key stays on the server.",
        alt: "Statistics page in Fairway with average score and results over time",
        href: "https://golf-scorecard-ok6r.onrender.com/",
      },
    ],
    readCase: "Read the case",
    openApp: "Open the app",
    allWork: "View all projects",
    servicesTitle: "What I can build for you",
    services: [
      ["Web apps and interfaces", "Internal tools and public services that are fast, clear, and possible to keep building on. Usually in React and TypeScript."],
      ["Backend, API, and business logic", "Data models, permissions, bookings, and integrations that can be tested and maintained. Usually in Laravel and PostgreSQL."],
      ["Data flows and automation", "Data that is fetched, processed, and published on a schedule, without heavy operations. Usually in Python and GitHub Actions."],
    ],
    consultingTitle: "How you can hire me as a consultant",
    consultingLede:
      "I run my own business and am approved for Swedish F-tax. You talk directly to the person doing the work, and we agree on scope and price before I start.",
    consulting: [
      ["Defined project", "You have something to build: a web app, an internal tool, an integration, or an automation. I take it from need to deployed solution."],
      ["Extra developer on your team", "You already have developers but need more capacity. I work in your codebase and in your way of working, across frontend and backend."],
      ["Technical review", "You want a second opinion on an existing system or an idea. You get risks, priorities, and a proposed next step."],
    ],
    howTitle: "How I work",
    how: [
      ["Read the current state", "I start with user flows, data sources, constraints, and what already exists. It saves time later."],
      ["Make it runnable", "I prioritize a version that works for real over a large plan that never meets users."],
      ["Write for the next person", "Code, names, structure, and small notes should make it easy for me or someone else to continue."],
      ["Be clear about tradeoffs", "I say what is fast, what is robust, and what needs to wait. That makes decisions easier."],
    ],
    faqTitle: "Common questions about consulting",
    faq: [
      ["Do you take work outside Västervik?", "Yes. I am based in Västervik and can work on site in the area, for example in Vimmerby, Oskarshamn, and Kalmar. Remotely, I take work across Sweden."],
      ["What technology do you work with?", "Mostly React and TypeScript in the frontend, Laravel and PHP in the backend, PostgreSQL for data, and Python for data flows and automation."],
      ["Do you also handle IT support and operations?", "No, I consult in software development. I build and improve systems, but do not look after computers, networks, or user support."],
      ["Can you take over a system someone else built?", "Often, yes. I start by going through the code and how the system runs, then tell you what is reasonable to do."],
    ],
    finalTitle: "Need a software developer on a consulting basis?",
    finalText: "Send a message with your current state, goal, and what is getting in the way. I will respond with a concrete next step.",
    about: "Read about me",
  },
};

export default function DevHome({ lang }) {
  const t = copy[lang] || copy.sv;

  const pathname = pagePath("dev", lang);

  const seoTitle =
    lang === "en"
      ? "Software developer and consultant in Västervik | Alexander Ahman"
      : "Systemutvecklare och konsult i Västervik | Alexander Åhman";

  const seoDescription =
    lang === "en"
      ? "Hire a software developer in Västervik as a consultant: web apps, APIs, integrations, and automation with React, Laravel, and Python. On site or remote."
      : "Anlita en systemutvecklare i Västervik som konsult: webbappar, API:er, integrationer och automation med React, Laravel och Python. På plats eller på distans.";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Alexander Åhman",
    alternateName: "Alex Ahman",
    url: SITE_URL,
    jobTitle: lang === "en" ? "Software Developer and Consultant" : "Systemutvecklare och konsult",
    homeLocation: {
      "@type": "Place",
      name: "Västervik, Sweden",
    },
    sameAs: [
      "https://www.linkedin.com/in/alexander-%C3%A5hman/",
      "https://www.instagram.com/AlexAhman",
      "https://github.com/AlexAhmanHV",
    ],
    knowsAbout: ["React", "Laravel", "TypeScript", "Python", "PostgreSQL", "API development", "System design"],
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: lang === "en" ? "Software development consulting" : "Konsulttjänster inom systemutveckling",
    itemListElement: t.services.map(([name, description], index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name,
        description,
        provider: {
          "@type": "Person",
          name: "Alexander Åhman",
          url: SITE_URL,
        },
        areaServed: lang === "en" ? "Sweden and remote" : "Sverige och remote",
      },
    })),
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
      </Helmet>

      <Seo
        lang={lang === "en" ? "en" : "sv"}
        pathname={pathname}
        title={seoTitle}
        description={seoDescription}
        siteUrl={SITE_URL}
      />

      <section className="hwHero">
        <div className="hwInner">
          <h1>{t.headline}</h1>
          <div className="hwHeroRow">
            <div className="hwHeroText">
              <p>{t.lede}</p>
              <div className="hwActions">
                <Link className="hwBtn isWarm" to={pagePath("devKontakt", lang)}>
                  {t.ctaPrimary}
                </Link>
                <Link className="hwBtn isLine" to="#projekt">
                  {t.ctaSecondary}
                </Link>
              </div>
            </div>
            <div className="hwHeroShot">
              <img src="/projects/venueflow/landing.webp" alt={t.heroAlt} width="1280" height="900" fetchpriority="high" />
            </div>
          </div>
        </div>
      </section>

      <section id="projekt" aria-labelledby="projekt-rubrik">
        {t.work.map((item, index) => {
          const { band, list: image } = DEV_WORK[item.slug];
          return (
            <article className={`hwWork ${band}`} key={item.slug}>
              <div className="hwInner">
                {index === 0 ? (
                  <h2 className="hwWorksTitle" id="projekt-rubrik">
                    {t.workTitle}
                  </h2>
                ) : null}
                <div className="hwWorkRow">
                  <Link className="hwWorkShot" to={devCasePath(item.slug, lang)} tabIndex={-1}>
                    <img src={image.src} alt={item.alt} width={image.width} height={image.height} loading="lazy" />
                  </Link>
                  <div>
                    <h3>{item.title}</h3>
                    {item.facts ? (
                      <dl className="hwFacts">
                        {item.facts.map(([term, text]) => (
                          <div key={term}>
                            <dt>{term}</dt>
                            <dd>{text}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <p>{item.text}</p>
                    )}
                    <div className="hwWorkLinks">
                      <Link className="hwLink" to={devCasePath(item.slug, lang)} aria-label={`${t.readCase}: ${item.title}`}>
                        {t.readCase}
                      </Link>
                      <a className="hwLink" href={item.href} target="_blank" rel="noreferrer" aria-label={`${t.openApp}: ${item.title}`}>
                        {t.openApp}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="hwBlock">
        <div className="hwInner">
          <h2>{t.servicesTitle}</h2>
          <ul className="hwRows">
            {t.services.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <Link className="hwBtn isDark hwAllWork" to={pagePath("devProjekt", lang)}>
            {t.allWork}
          </Link>
        </div>
      </section>

      <section className="hwBlock hwMe">
        <div className="hwInner hwMeRow">
          <img src="/Alex-1200.jpg" alt="Alexander Åhman" width="1200" height="1467" loading="lazy" />
          <div>
            <h2>{t.consultingTitle}</h2>
            <p>{t.consultingLede}</p>
            <ul className="hwSteps">
              {t.consulting.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="hwBlock">
        <div className="hwInner hwFaqRow">
          <h2>{t.howTitle}</h2>
          <ol className="hwSteps isOnPaper">
            {t.how.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq title={t.faqTitle} items={t.faq} />

      <EndCta
        title={t.finalTitle}
        text={t.finalText}
        primaryTo={pagePath("devKontakt", lang)}
        primaryLabel={t.ctaPrimary}
        secondaryTo={pagePath("devProjekt", lang)}
        secondaryLabel={t.allWork}
      >
        {BOOKING_URL ? (
          <a className="hwLink" href={BOOKING_URL} target="_blank" rel="noreferrer">
            {t.ctaBook}
          </a>
        ) : null}
        <Link className="hwLink" to={pagePath("devOm", lang)}>
          {t.about}
        </Link>
      </EndCta>
    </>
  );
}
