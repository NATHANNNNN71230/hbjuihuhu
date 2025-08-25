import CTAButton from "../_components/CTAButton";
// We replace the previous floating gallery with a 3D ring carousel to create
// a showroom effect. Each project appears on a panel positioned around
// a cylinder and gently rotates. RingCarousel manages the layout and
// rotation logic.
import RingCarousel from "@/components/ui/RingCarousel";

/**
 * The Réalisations page showcases a selection of our favourite projects
 * using a floating gallery. Each card gently bobs up and down thanks
 * to a custom CSS animation defined in globals.css. The images are
 * accompanied by a title and a short description to provide context.
 */
export default function RealisationsPage() {
  // Array of project entries: image source, title and description. These
  // assets reside in /public/realisations and were provided as part of
  // the inspiration photos. Feel free to extend or modify this list.
  const projects = [
    {
      src: "/realisations/img1.jpg",
      title: "Cartes NFC",
      description: "Planches NFC personnalisées pour Google, PayPal, menus et plus encore."
    },
    {
      src: "/realisations/img2.jpg",
      title: "Boutique The One",
      description: "Design d'intérieur et signalétique haut de gamme pour The One Store."
    },
    {
      src: "/realisations/img3.jpg",
      title: "Boutique The One",
      description: "Aménagement retail et merchandising pour optimiser l'expérience client."
    },
    {
      src: "/realisations/img4.jpg",
      title: "Branding Impasto",
      description: "Identité visuelle et supports print pour le restaurant Impasto."
    },
    {
      src: "/realisations/img5.jpg",
      title: "Signalétique Impasto",
      description: "Vitrine et enseigne lumineuse pour mettre en valeur la marque."
    },
  ];
  return (
    <main className="relative overflow-hidden">
      {/* Header section introducing the projects page */}
      <section className="container relative z-10 py-20 text-center">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Nos</span>
          &nbsp;<span className="italic">projets</span>
        </h1>
        <p className="mt-3 mx-auto max-w-3xl text-zinc-300 italic">
          Explorez notre showroom interactif : faites pivoter le carrousel pour
          découvrir des exemples de logos, de signalétique, de boutiques
          aménagées et de cartes NFC. Chaque panneau met en lumière une facette
          de notre savoir‑faire.
        </p>
      </section>
      {/* 3D ring carousel.  We map each project into a panel with its image, title and description. */}
      <section className="container relative z-10 py-10">
        <RingCarousel
          items={projects.map((proj, idx) => (
            <div
              key={idx}
              className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-zinc-900/80 shadow-xl ring-1 ring-white/10 backdrop-blur-md"
            >
              <div className="relative flex-1">
                <img
                  src={proj.src}
                  alt={proj.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 transition-opacity duration-500" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-playfair font-semibold text-white">
                  {proj.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  {proj.description}
                </p>
              </div>
            </div>
          ))}
        />
      </section>
      {/* Call to action encouraging visitors to get in touch */}
      <div className="container relative z-10 mb-16 text-center">
        <CTAButton
          href="/contact"
          className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20"
        >
          Discuter de votre projet
        </CTAButton>
      </div>
    </main>
  );
}
