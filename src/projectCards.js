// Projektkort (sammanfattningar) för case-listorna. Projects visar utvecklarcasen
// och HemsidorExempel problemtexten för hemsidecasen, se DEV_CASES och HEMSIDOR_CASES i paths.js.
// Hemsidespåret finns bara på svenska, så hemsidecasen saknar engelska kort.
export const PROJECT_CARDS = {
  sv: [
    {
      title: "Bröd & Deli",
      problem:
        "Ett bageri på Allén i Västervik behövde en hemsida där kunderna snabbt hittar sortiment, öppettider och vägen dit, oftast i mobilen.",
      solution:
        "En snabb statisk Next.js-sajt med sortimentet i åtta kategorier med bilder, en kontaktsida med öppettider och karta, och egen domän: brodochdeli.se.",
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Render"],
      slug: "brod-och-deli",
      href: "https://brodochdeli.se/",
      linkText: "Besök sajten",
    },
    {
      title: "Ankarsrums Jaktskytteklubb",
      problem:
        "Skytteklubbens gamla hemsida låg nere, och styrelsen behövde kunna uppdatera nyheter och banbokningar utan att koda.",
      solution:
        "En ny hemsida med innehållet återskapat från den gamla sajten, sidor för banor, medlemskap och jägarexamen, och ett inloggat adminläge för nyheter och kalender.",
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Neon Postgres", "Render"],
      slug: "ankarsrums-jsk",
      href: "https://ankarsrums-jaktskytteklubb.onrender.com/",
      linkText: "Besök sajten",
    },
    {
      title: "Lördagsgolf",
      problem:
        "Besökare ska snabbt förstå bana, upplägg och resultat, samtidigt som arrangörerna behöver ett säkert sätt att registrera spelare, rundor och banor utan att röra databasen direkt.",
      solution:
        "Jag byggde en React/Vite-frontend som pratar med en egen ASP.NET Core-backend: publika säsongs- och spelarsidor, en adminpanel bakom JWT-inloggning för att hantera spelare, rundor och banor, samt ett adapterlager som normaliserar API-svarens skiftande form.",
      stack: ["React 19", "Vite", "React Router", "Tailwind", "ASP.NET Core", "JWT", "Render"],
      slug: "lordagsgolf",
      href: "https://lordagsgolf.se/",
      linkText: "Besök webbplats",
    },
    {
      title: "Kommunfotbollen",
      problem:
        "Lokalfotboll är utspridd över flera källor och lokaltidningar. Ingen enskild plats samlar tabeller, matcher och målskyttar för kommunens lag, uppdaterat automatiskt.",
      solution:
        "Jag byggde en Next.js-app som varje kväll hämtar fem serier från Everysport och artiklar från tre lokaltidningar. Claude bedömer vilka artiklar som handlar om lagen och läser matchreferaten för att plocka ut målskyttar ur fritext. Varje lokalt lag har en egen sida med nästa match, tabellutdrag, matcher och nyheter.",
      stack: ["Next.js 16", "TypeScript", "Drizzle ORM", "Supabase", "Zod", "Tailwind v4", "Anthropic SDK", "sharp", "Render"],
      slug: "kommunfotboll",
      href: "https://kommunfotboll.onrender.com/",
      linkText: "Öppna appen",
    },
    {
      title: "VenueFlow",
      problem:
        "En verksamhetsnära bokningsprodukt behöver hantera gäster, resurser, tider, personalroller och konflikter utan att skapa friktion för användaren.",
      solution:
        "Jag byggde en Laravel-baserad plattform med publik bokning utan konto, admin- och staff-vyer, RBAC, tenant-isolering och transaktionssäker kontroll av bokningskrockar.",
      stack: ["Laravel 11", "PHP 8.3", "Neon PostgreSQL", "Blade", "Tailwind", "Alpine.js", "Render"],
      slug: "venueflow",
      href: "https://venueflow-wjh1.onrender.com/",
      linkText: "Öppna appen",
    },
    {
      title: "Fairway",
      problem:
        "Att föra runda på papper ger ingen data att förbättra sig från. Golfare behöver ett sätt att logga rundor hål för hål och få konkret återkoppling på vad som faktiskt kostade slag.",
      solution:
        "Jag byggde en fullstack Next.js-app med hål-för-hål-scorecard, localStorage-lagring, statistikdiagram, screenshot-import via AI-vision och Claude-driven coachinganalys per runda.",
      stack: ["Next.js 16", "TypeScript", "Tailwind v4", "Anthropic SDK", "Zod", "Render"],
      slug: "fairway",
      href: "https://golf-scorecard-ok6r.onrender.com/",
      linkText: "Öppna appen",
    },
    {
      title: "Kvitt",
      problem:
        "Att dela utlägg i grupp (resa, sommarstuga, matlag) slutar ofta i ett virrvarr av småskulder korsvis mellan alla, och ingen vet riktigt vem som ska betala vem.",
      solution:
        "Jag byggde en Laravel + Inertia + Vue-app med grupper, delade utlägg och en girig skuldförenklingsalgoritm som räknar ut det minsta antalet transaktioner som krävs för att göra upp hela gruppens mellanhavanden, plus påminnelser med en atomärt skyddad nedkylning.",
      stack: ["Laravel 13", "PHP 8.3", "Inertia.js", "Vue 3", "PostgreSQL", "Pest", "Larastan", "Tailwind v4", "Render"],
      slug: "kvitt",
      href: "https://kvitt-web.onrender.com/",
      linkText: "Öppna appen",
    },
    {
      title: "FlagForge",
      problem:
        "Att slå på och av funktioner i produktion utan att kunna kontrollera vem som godkänner det, spåra vad som ändrades, eller rulla tillbaka snabbt är farligt i en verksamhet med flera miljöer och flera personer inblandade.",
      solution:
        "Jag byggde en Laravel-baserad feature-flag-kontrollpanel à la LaunchDarkly: projekt-scopade API-nycklar, deterministisk rollout-hashning, ett draft/publish-flöde per miljö med tvåpersonersgodkännande för kritiska flaggor, en \"break-glass\"-nödöppning, och en omutlig audit-logg med kontrollsummekedja.",
      stack: ["Laravel 12", "PHP 8.3", "PostgreSQL", "PHPUnit", "Pint", "GitHub Actions", "Render"],
      slug: "flagforge",
      href: "https://flagforge-ira0.onrender.com/",
      linkText: "Öppna appen",
    },
    {
      title: "FX Monitor",
      problem:
        "Växelkurser behöver kunna jämföras över tid med KPI:er, diagram och riskindikatorer utan att kräva tung backenddrift.",
      solution:
        "Jag byggde en monorepo med React/TypeScript-frontend och en Python-pipeline som hämtar ECB-data, publicerar statiska JSON-filer och uppdateras dagligen via GitHub Actions.",
      stack: ["React", "TypeScript", "Vitest", "Python", "pytest", "ruff", "Chart.js", "GitHub Actions"],
      slug: "fx-monitor",
      href: "https://fx-monitor-tlpr.onrender.com",
      linkText: "Öppna appen",
    },
  ],
  en: [
    {
      title: "Lördagsgolf",
      problem:
        "Visitors need to understand the course, setup, and results quickly, while the organizers need a secure way to register players, rounds, and courses without touching the database directly.",
      solution:
        "I built a React/Vite frontend that talks to a purpose-built ASP.NET Core backend: public season and player pages, an admin panel behind JWT login for managing players, rounds, and courses, and an adapter layer that normalizes the API's varying response shapes.",
      stack: ["React 19", "Vite", "React Router", "Tailwind", "ASP.NET Core", "JWT", "Render"],
      slug: "lordagsgolf",
      href: "https://lordagsgolf.se/",
      linkText: "Visit website",
    },
    {
      title: "Kommunfotbollen",
      problem:
        "Local football coverage is scattered across sources and local newspapers. No single place aggregates standings, matches, and goal scorers for a town's teams, kept automatically up to date.",
      solution:
        "I built a Next.js app that pulls five leagues from Everysport and articles from three local newspapers every evening. Claude decides which articles are about the teams and reads match reports to pull goal scorers out of free text. Every local team has its own page with the next match, a table excerpt, results, and news.",
      stack: ["Next.js 16", "TypeScript", "Drizzle ORM", "Supabase", "Zod", "Tailwind v4", "Anthropic SDK", "sharp", "Render"],
      slug: "kommunfotboll",
      href: "https://kommunfotboll.onrender.com/",
      linkText: "Open app",
    },
    {
      title: "VenueFlow",
      problem:
        "A business-facing booking product needs to handle guests, resources, times, staff roles, and conflicts without creating friction for the user.",
      solution:
        "I built a Laravel platform with public booking without accounts, admin and staff views, RBAC, tenant isolation, and transaction-safe booking conflict checks.",
      stack: ["Laravel 11", "PHP 8.3", "Neon PostgreSQL", "Blade", "Tailwind", "Alpine.js", "Render"],
      slug: "venueflow",
      href: "https://venueflow-wjh1.onrender.com/",
      linkText: "Open app",
    },
    {
      title: "Fairway",
      problem:
        "Tracking a round on paper gives you no data to improve from. Golfers need a way to log rounds hole by hole and get concrete feedback on what actually cost strokes.",
      solution:
        "I built a full-stack Next.js app with a hole-by-hole scorecard, localStorage persistence, statistics charts, screenshot import via AI vision, and Claude-powered coaching analysis per round.",
      stack: ["Next.js 16", "TypeScript", "Tailwind v4", "Anthropic SDK", "Zod", "Render"],
      slug: "fairway",
      href: "https://golf-scorecard-ok6r.onrender.com/",
      linkText: "Open app",
    },
    {
      title: "Kvitt",
      problem:
        "Splitting expenses in a group (a trip, a shared cabin, a dinner club) quickly turns into a tangle of small debts crossing between everyone, and nobody's quite sure who owes whom.",
      solution:
        "I built a Laravel + Inertia + Vue app with groups, split expenses, and a greedy debt-simplification algorithm that computes the minimum number of transactions needed to settle the whole group, plus reminders with an atomically-protected cooldown.",
      stack: ["Laravel 13", "PHP 8.3", "Inertia.js", "Vue 3", "PostgreSQL", "Pest", "Larastan", "Tailwind v4", "Render"],
      slug: "kvitt",
      href: "https://kvitt-web.onrender.com/",
      linkText: "Open app",
    },
    {
      title: "FlagForge",
      problem:
        "Turning features on and off in production without control over who approves it, traceability for what changed, or a fast rollback path is dangerous once multiple environments and multiple people are involved.",
      solution:
        "I built a Laravel-based feature-flag control plane in the style of LaunchDarkly: project-scoped API keys, deterministic rollout hashing, a draft/publish workflow per environment with two-person approval for critical flags, a break-glass emergency override, and an immutable audit log with a checksum chain.",
      stack: ["Laravel 12", "PHP 8.3", "PostgreSQL", "PHPUnit", "Pint", "GitHub Actions", "Render"],
      slug: "flagforge",
      href: "https://flagforge-ira0.onrender.com/",
      linkText: "Open app",
    },
    {
      title: "FX Monitor",
      problem:
        "Exchange rates need comparison over time with KPIs, charts, and risk indicators without heavy backend operations.",
      solution:
        "I built a monorepo with a React/TypeScript frontend and Python pipeline that fetches ECB data, publishes static JSON files, and updates daily through GitHub Actions.",
      stack: ["React", "TypeScript", "Vitest", "Python", "pytest", "ruff", "Chart.js", "GitHub Actions"],
      slug: "fx-monitor",
      href: "https://fx-monitor-tlpr.onrender.com",
      linkText: "Open app",
    },
  ],
};
