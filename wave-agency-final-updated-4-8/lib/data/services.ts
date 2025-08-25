export type Service = {
  slug: string;
  title: string;
  summary: string;
  features: string[];
  cta?: string;
};
export const services: Service[] = [
  {
    slug: "graphisme-identite",
    title: "Graphisme & Identité",
    summary:
      "Logos, chartes graphiques, menuboards, kakémonos, flocage de véhicule, vitrophanie… tout pour une image cohérente et percutante.",
    features: [
      "Création de logos et identités visuelles complètes", // logos et chartes
      "Conception de supports print & grand format (flyers, affiches, kakémonos)",
      "Flocage de véhicules et signalétique intérieure/extérieure", // flocage
      "Vitrophanie sur mesure et menuboards", // vitrophanie
      "Enseignes lumineuses & néon personnalisées" // enseignes
    ],
  },
  {
    slug: "digital-et-ia",
    title: "Digital & IA",
    summary:
      "Sites vitrines et e‑commerce, optimisation SEO, automatisations IA pour newsletters, chatbots, paniers abandonnés et plus encore.",
    features: [
      "Création de sites vitrines & boutiques e‑commerce performantes", // sites
      "Design UX/UI sur mesure, responsive & accessible", // design
      "Optimisation SEO et analyses de trafic", // seo
      "Automatisations IA: newsletters, chatbots, paniers abandonnés", // IA
      "Hébergement, maintenance & évolutions" // hosting
    ],
  },
  {
    slug: "nfc-et-print",
    title: "NFC & Print",
    summary:
      "Cartes de visite et plaques NFC personnalisables aux couleurs de Google, Instagram, PayPal, Planity, Airbnb, TikTok, WhatsApp, Doctolib…",
    features: [
      "Cartes de visite NFC premium (format carte de crédit)",
      "Plaques NFC rondes et carrées pour vitrines et comptoirs",
      "Personnalisation complète (logos, couleurs, typographies)",
      "Programmation des liens et intégration des analytics",
      "Livraison rapide et tarifs dégressifs" // features
    ],
  },
  {
    slug: "marketing-et-social",
    title: "Marketing & Social",
    summary:
      "Community management, création de contenu, planning éditorial et collaborations avec des influenceurs pour booster votre visibilité.",
    features: [
      "Gestion de réseaux sociaux & community management", // gestion
      "Stratégie éditoriale & calendrier de publications", // planning
      "Création de contenus photo, vidéo & motion design", // contenus
      "Mise en relation avec influenceurs & reporting", // collab
      "Publications, modération & analyses" // suivi
    ],
  },
  {
    slug: "evenementiel-et-media",
    title: "Événementiel & Média",
    summary:
      "Photo, vidéo et drone, organisation d'événements, location de photobooth et couverture médias pour marquer vos moments clés.",
    features: [
      "Prises de vue événementielles (photo, vidéo, drone)", // captation
      "Organisation et coordination d'événements", // organisation
      "Location de photobooth & bornes interactives", // location
      "Aftermovies, montage et post‑production", // montage
      "Diffusion et promotion sur réseaux" // diffusion
    ],
  },
  {
    slug: "signage-retail",
    title: "Signage & Retail",
    summary:
      "Conception de devantures, vitrophanie, merchandising et aménagement d'espaces pour attirer et retenir vos clients.",
    features: [
      "Design et fabrication de devantures sur mesure", // devantures
      "Vitrophanie, signalétique et habillages vitrines", // vitrophanie
      "Aménagement intérieur de boutiques et corners", // retail
      "Merchandising et optimisation de l'expérience client", // merchandising
      "Installation et maintenance des supports" // installation
    ],
  },
];
