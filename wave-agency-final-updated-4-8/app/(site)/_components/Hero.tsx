"use client";
import { motion } from "framer-motion";
import CTAButton from "./CTAButton";
import ShinyText from "@/components/animations/ShinyText";
// Remove SplitText here to avoid garbling of letters on some reloads
import AuroraBg from "@/components/backgrounds/Aurora";
import GradientBlinds from "@/components/backgrounds/GradientBlinds";
import CountUp from "@/components/animations/CountUp";
import { Users, Briefcase, Layers, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated aurora background */}
      <AuroraBg />
      {/* Gradient blinds overlay to provide subtle moving stripes on the hero. */}
      <GradientBlinds colorStart="#39137e" colorEnd="#7b1fa2" />
      <div className="container py-28 md:py-36">
        {/* Hero headline emphasising our promise to orchestrate your success. */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-balance text-4xl md:text-6xl font-playfair font-bold tracking-tight leading-tight"
        >
          {/* We highlight "succès" with a shiny colour to draw the eye towards the
              outcome we deliver.  The italic emphasis underlines our promise
              to orchestrate success for our clients. */}
          <ShinyText>
            Laissez‑nous orchestrer&nbsp;
            <span className="italic text-brand-400">votre succès</span>
          </ShinyText>
        </motion.h1>
        {/* Subheading describing the wide range of services we offer with a promise of a 24 h quote.  This sentence emphasises the breadth of our offer: from logos to
            e‑commerce sites, plaques NFC, stratégie marketing et événements. */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="mt-6 max-w-3xl text-lg text-zinc-300 italic"
        >
          Du logo à la devanture, du site e‑commerce aux plaques NFC, en passant
          par la stratégie marketing et les événements — nous créons des solutions sur mesure
          qui propulsent votre entreprise.
        </motion.p>
        {/* Call‑to‑action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <CTAButton href="/contact">Demander un devis</CTAButton>
          <CTAButton
            href="/services"
            className="border border-white/20 bg-transparent text-white/80 hover:bg-white/10 hover:text-white"
          >
            Voir nos services
          </CTAButton>
        </motion.div>
        {/* Stats counters illustrating trust and efficiency.  Update values per new brief. */}
        <div className="mt-16 grid gap-10 sm:grid-cols-3 text-center text-sm md:text-base text-zinc-300">
          {/* Clients accompanied */}
          <div className="flex flex-col items-center gap-3">
            <Users className="h-7 w-7 md:h-8 md:w-8 text-brand-400" />
            <span className="text-4xl md:text-5xl font-bold text-white">
              {/* Display +250 clients accompanied.  We keep CountUp for the numerical animation and append a plus sign. */}
              <CountUp end={250} suffix="+" />
            </span>
            <div className="max-w-xs">Clients accompagnés</div>
          </div>
          {/* Average client rating */}
          <div className="flex flex-col items-center gap-3">
            {/* Use the star icon to evoke reviews and credibility */}
            <Star className="h-7 w-7 md:h-8 md:w-8 text-brand-400" />
            {/* Display static rating value */}
            <span className="text-4xl md:text-5xl font-bold text-white">4,9</span>
            {/* Replace the row of stars with a descriptive label */}
            <p className="text-sm text-zinc-300">Note Google</p>
          </div>
          {/* Domains of expertise */}
          <div className="flex flex-col items-center gap-3">
            <Layers className="h-7 w-7 md:h-8 md:w-8 text-brand-400" />
            <span className="text-4xl md:text-5xl font-bold text-white">
              <CountUp end={10} />
            </span>
            <div className="max-w-xs">Domaines d'expertise</div>
          </div>
        </div>
      </div>
        {/* Divider line at bottom */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
    </section>
  );
}
