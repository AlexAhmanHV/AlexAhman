// Bilder och färgfält per projekt i utvecklarspåret (färgerna ligger i hemsidor.css).
// hero är öppningen i caset, list är bilden på startsidan och i projektlistan.
const image = (file, height = 900) => ({ src: `/projects/${file}.webp`, width: 1280, height });

export const DEV_WORK = {
  venueflow: { band: "isVenue", hero: image("venueflow/landing"), list: image("venueflow/floor-plan") },
  "fx-monitor": { band: "isFx", hero: image("fx-monitor/dashboard", 1400), list: image("fx-monitor/dashboard", 1400) },
  fairway: { band: "isFairway", hero: image("fairway/dashboard", 1363), list: image("fairway/stats", 2097) },
  kommunfotboll: { band: "isKommun", hero: image("kommunfotboll/home"), list: image("kommunfotboll/home") },
  kvitt: { band: "isKvitt", hero: image("kvitt/oversikt"), list: image("kvitt/oversikt") },
  flagforge: {
    band: "isFlag",
    hero: image("flagforge/project-environments", 2741),
    list: image("flagforge/project-environments", 2741),
  },
  lordagsgolf: { band: "isGolf", hero: image("lordagsgolf/home"), list: image("lordagsgolf/home") },
};
