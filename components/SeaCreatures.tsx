"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useReady } from "@/context/ReadyContext";
import { READY_IDS } from "@/components/LoadingScreen";

const creatures = [
  // ── ZONA SUNLIGHT & CORAL SHELF (0m - 500m) ──
  // 1. Manta Ray (gliding gracefully across upper coral shelf)
  { id: "manta-1", image: "/creatures/manta.webp", alt: "Manta ray", top: "14%", delay: -35, duration: 135, direction: -1, x: ["110vw", "70vw", "30vw", "-20vw"], y: ["10vh", "-25vh", "30vh", "0vh"], rotate: [16, -20, 12, 0], scale: [0.78, 0.84, 0.78, 0.86], type: "ray" },

  // 2. Jellyfish (drifting in upper-mid turquoise currents)
  { id: "jelly-1", image: "/creatures/jellyfish.webp", alt: "Jellyfish", top: "24%", delay: -22, duration: 95, direction: -1, x: ["110vw", "75vw", "40vw", "-15vw"], y: ["-10vh", "35vh", "-25vh", "15vh"], rotate: [-12, 18, -15, 10], scale: [0.6, 0.66, 0.6, 0.68], type: "jelly" },

  // 3. Hatchetfish (shimmering twilight transition)
  { id: "hatchet-1", image: "/creatures/hatchetfish.webp", alt: "Hatchetfish", top: "33%", delay: -5, duration: 75, direction: -1, x: ["120vw", "75vw", "25vw", "-20vw"], y: ["15vh", "40vh", "15vh", "45vh"], rotate: [-24, 24, -28, 0], scale: [0.5, 0.56, 0.5, 0.6], type: "hatchet" },

  // ── ZONA TWILIGHT & MIDNIGHT (800m - 3.000m) ──
  // 4. Jellyfish 2 (bioluminescent pulse in twilight)
  { id: "jelly-2", image: "/creatures/jellyfish.webp", alt: "Jellyfish", top: "44%", delay: -85, duration: 105, direction: 1, x: ["-15vw", "35vw", "75vw", "120vw"], y: ["30vh", "-20vh", "35vh", "-10vh"], rotate: [-18, 22, -15, -5], scale: [0.65, 0.72, 0.65, 0.74], type: "jelly" },

  // 5. Anglerfish (midnight bioluminescent hunter)
  { id: "angler-1", image: "/creatures/anglerfish.webp", alt: "Anglerfish", top: "53%", delay: -15, duration: 120, direction: 1, x: ["-10vw", "25vw", "65vw", "110vw"], y: ["0vh", "30vh", "-15vh", "20vh"], rotate: [16, -20, 18, 5], scale: [0.65, 0.72, 0.65, 0.75], type: "angler" },

  // 6. Viperfish (deep midnight predator)
  { id: "viper-1", image: "/creatures/viperfish.webp", alt: "Viperfish", top: "61%", delay: -12, duration: 85, direction: 1, x: ["-20vw", "30vw", "80vw", "120vw"], y: ["-20vh", "25vh", "-25vh", "30vh"], rotate: [22, -25, 26, -5], scale: [0.6, 0.65, 0.6, 0.68], type: "viper" },

  // 7. Oarfish (serpentine deep-sea ribbon)
  { id: "oarfish-1", image: "/creatures/oarfish.webp", alt: "Oarfish", top: "68%", delay: -28, duration: 155, direction: 1, x: ["-30vw", "20vw", "80vw", "130vw"], y: ["-30vh", "-5vh", "40vh", "10vh"], rotate: [12, 20, -16, -5], scale: [1, 1.06, 1, 1.1], type: "oarfish" },

  // ── ZONA ABYSSAL & HADAL TRENCH (3.500m - 6.500m) ──
  // 8. Gulper Eel (abyssal zone)
  { id: "eel-1", image: "/creatures/eel.webp", alt: "Gulper Eel", top: "75%", delay: -18, duration: 130, direction: -1, x: ["-20vw", "35vw", "95vw", "120vw"], y: ["35vh", "-5vh", "25vh", "-20vh"], rotate: [-22, 16, -25, 5], scale: [0.7, 0.75, 0.7, 0.8], type: "eel" },

  // 9. Giant Squid (deep abyssal leviathan)
  { id: "squid-1", image: "/creatures/squid.webp", alt: "Giant Squid", top: "82%", delay: -50, duration: 160, direction: 1, x: ["120vw", "80vw", "40vw", "-20vw"], y: ["40vh", "10vh", "-15vh", "-35vh"], rotate: [14, 18, 12, 10], scale: [0.85, 0.92, 0.85, 0.95], type: "squid" },

  // 10. Dumbo Octopus (hadal seabed dweller)
  { id: "dumbo-1", image: "/creatures/dumbo.webp", alt: "Dumbo Octopus", top: "88%", delay: -70, duration: 110, direction: -1, x: ["120vw", "60vw", "20vw", "-30vw"], y: ["-20vh", "15vh", "-25vh", "5vh"], rotate: [-16, 20, -14, 0], scale: [0.58, 0.64, 0.58, 0.66], type: "dumbo" },

  // 11. Anglerfish 2 (hadal trench guardian)
  { id: "angler-2", image: "/creatures/anglerfish.webp", alt: "Anglerfish", top: "93%", delay: -60, duration: 125, direction: -1, x: ["115vw", "65vw", "25vw", "-25vw"], y: ["15vh", "-35vh", "15vh", "-20vh"], rotate: [24, -22, 16, 0], scale: [0.55, 0.62, 0.55, 0.65], type: "angler" },

  // 12. Manta Ray 2 (mid-deep current)
  { id: "manta-2", image: "/creatures/manta.webp", alt: "Manta ray", top: "38%", delay: -110, duration: 145, direction: 1, x: ["-25vw", "25vw", "85vw", "115vw"], y: ["-30vh", "25vh", "-25vh", "20vh"], rotate: [20, -24, 18, 0], scale: [0.76, 0.82, 0.76, 0.86], type: "ray" },
];

export default function SeaCreatures() {
  const { reportReady } = useReady();
  useEffect(() => { reportReady(READY_IDS.SEA); }, [reportReady]);

  return (
    <div className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden opacity-75">
      {creatures.map((c, index) => (
        <motion.div
          key={c.id}
          className={`deep-creature ${index >= 6 ? "hidden md:block" : ""}`}
          style={{ left: "0%", top: c.top, x: c.x[0], y: c.y[0] }}
          animate={{ x: c.x, y: c.y, rotate: c.rotate, scale: c.scale }}
          transition={{ duration: c.duration, delay: c.delay, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
          aria-hidden="true"
        >
          <div style={{ transform: `scaleX(${c.direction})`, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img
              src={c.image}
              alt={c.alt}
              className="creature-img"
              draggable="false"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
