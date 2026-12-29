import { useState } from "react";
import Seo from "../Seo";
import ContactView from "../components/hemsidor/ContactView";
import { pagePath } from "../paths";

import { SITE_URL } from "../routes";
const BOOKING_URL = import.meta.env.VITE_BOOKING_URL || "";

const copy = {
  sv: {
    title: "Skriv kort vad du bygger, så tar vi det därifrån",
    lede:
      "Hör av dig om du behöver en utvecklare för ett konkret projekt, ett konsultuppdrag eller en roll mellan produkt, frontend och backend.",
    formTitle: "Skicka ett meddelande",
    bookingCta: "Boka ett första samtal",
    name: "Namn",
    email: "E-post",
    message: "Meddelande",
    button: "Skicka meddelande",
    sending: "Skickar...",
    success: "Tack! Ditt meddelande är skickat.",
    error: "Något gick fel. Försök igen eller maila mig direkt.",
    fitTitle: "Bra skäl att höra av sig",
    fitItems: [
      "Ni behöver en utvecklare till ett konkret projekt eller en tidsbegränsad insats.",
      "Ni behöver få en idé eller halvfärdig lösning till körbar produkt.",
      "Ni har ett systemflöde som behöver bli tydligare, snabbare eller lättare att förvalta.",
      "Ni söker en fullstackutvecklare som kan bidra praktiskt utan lång startsträcka.",
    ],
    photoAlt: "Porträtt av Alexander Åhman",
    note: "Jag svarar vanligtvis inom ett dygn på vardagar. Första samtalet tar 15–20 minuter och är kostnadsfritt. Jag finns i Västervik och jobbar även på distans.",
    links: [
      ["Projekt", "devProjekt"],
      ["Tjänster", "dev"],
      ["Om mig", "devOm"],
    ],
  },

  // Hemsidespåret (bara svenska): samma formulär, men texten riktar sig till företag.
  hemsidor: {
    title: "Berätta om ditt företag",
    lede:
      "Skriv några rader om verksamheten, vad hemsidan ska göra och när du vill komma igång. Jag svarar inom ett dygn med ett förslag och ett pris. Fast pris, ingen moms och godkänd för F-skatt.",
    note: "Första samtalet tar 15–20 minuter och är kostnadsfritt. Jag finns i Västervik och jobbar även på distans.",
    fitTitle: "Bra att skriva med",
    fitItems: [
      "Vad verksamheten gör och vilka kunderna är.",
      "Vad hemsidan ska hjälpa till med: bli hittad, visa sortiment eller meny, ta emot förfrågningar eller bokningar.",
      "När du vill att sidan ska vara klar.",
      "Om du redan har en hemsida, domän, logga eller bilder att utgå från.",
    ],
  },

  en: {
    title: "Send the short version of what you are building",
    lede:
      "Reach out if you need a developer for a concrete project, consulting work, or a role between product, frontend, and backend.",
    formTitle: "Send a message",
    bookingCta: "Book an intro call",
    name: "Name",
    email: "Email",
    message: "Message",
    button: "Send",
    sending: "Sending...",
    success: "Thanks! Your message was sent.",
    error: "Something went wrong. Please try again or email me directly.",
    fitTitle: "Good reasons to get in touch",
    fitItems: [
      "You need a developer for a concrete project or a time-limited engagement.",
      "You need to turn an idea or unfinished solution into a runnable product.",
      "You have a system flow that needs to become clearer, faster, or easier to maintain.",
      "You are looking for a full-stack developer who can contribute practically without a long ramp-up.",
    ],
    photoAlt: "Portrait of Alexander Ahman",
    note: "I usually reply within 24 hours on weekdays. The first call takes 15–20 minutes and is free. I am based in Västervik and also work remotely.",
    links: [
      ["Projects", "devProjekt"],
      ["Services", "dev"],
      ["About", "devOm"],
    ],
  },
};

const envFormId = import.meta.env.VITE_FORMSPREE_FORM_ID || "";
const formId = !envFormId || envFormId === "XXXXXXXX" ? "mkozqlqp" : envFormId;
const formAction = `https://formspree.io/f/${formId}`;

export default function Contact({ lang, track }) {
  const isHemsidor = track === "hemsidor";
  const t = isHemsidor ? { ...copy.sv, ...copy.hemsidor } : copy[lang] || copy.sv;
  const pathname = isHemsidor ? pagePath("hemsidorKontakt") : pagePath("devKontakt", lang);

  const seoTitle = isHemsidor
    ? "Kontakt – hemsida för ditt företag | Alexander Åhman"
    : lang === "en"
      ? "Hire a software developer – contact | Alexander Ahman"
      : "Anlita en systemutvecklare – kontakt | Alexander Åhman";

  const seoDescription = isHemsidor
    ? "Kontakta Alexander Åhman i Västervik om en ny hemsida för ditt företag eller din förening. Berätta om verksamheten så får du ett förslag och ett pris."
    : lang === "en"
      ? "Contact Alexander Ahman in Västervik about full-stack development, consulting work, React, Laravel, APIs, data flows, and product-facing systems."
      : "Kontakta Alexander Åhman i Västervik om fullstackutveckling, konsultuppdrag, React, Laravel, API:er, dataflöden och produktnära system.";

  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "", text: "" });
    const form = event.currentTarget;

    try {
      setIsSubmitting(true);
      const formData = new FormData(form);
      const response = await fetch(formAction, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const formspreeError = data?.errors?.[0]?.message;
        throw new Error(formspreeError || "Submit failed");
      }
      form.reset();
      setStatus({ type: "success", text: t.success });
    } catch (error) {
      setStatus({
        type: "error",
        text: error?.message ? `${t.error} (${error.message})` : t.error,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const seo = (
    <Seo
      lang={lang === "en" ? "en" : "sv"}
      pathname={pathname}
      title={seoTitle}
      description={seoDescription}
      siteUrl={SITE_URL}
      image={isHemsidor ? "/dela/hemsidor.jpg" : undefined}
    />
  );

  const links = isHemsidor
    ? [
        ["Priser", pagePath("hemsidorPriser")],
        ["Exempel", pagePath("hemsidorExempel")],
        ["Guide", pagePath("hemsidorGuide")],
      ]
    : t.links.map(([label, page]) => [label, pagePath(page, lang)]);

  return (
    <>
      {seo}
      <ContactView
        t={t}
        track={isHemsidor ? "hemsidor" : "systemutveckling"}
        links={links}
        bookingUrl={BOOKING_URL}
        formAction={formAction}
        status={status}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
      />
    </>
  );
}
