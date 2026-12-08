"use client";

import { motion } from "framer-motion";

export function HeroIllustration() {
  return (
    <motion.div
      className="hero-art"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      role="img"
      aria-label="Illustration of lost and found items connected on a neighborhood map"
    >
      <svg className="map-lines" viewBox="0 0 650 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M45-20 100 94l-78 93 141 49-46 121 98 164M188-20l24 129-92 58 43 139 126 36-8 126M335-15l-7 141 103 43-21 134 88 61-23 142M501-16l19 119-76 63 58 123-27 113 105 88M-10 89l122 36 102-42 105 61 110-35 92 45 144-33M-8 197l168 39 85-54 105 31 92-47 117 44 108-25M-12 312l151-18 126 61 89-62 103 43 91-50 120 39M-22 420l180-56 106 54 89-44 97 41 93-57 122 42" />
        <path d="M64 391c66-81 134-28 194-94 45-50 75-14 120-57 61-59 92-14 143-108" className="route-line" />
        <circle cx="64" cy="391" r="9" /><circle cx="521" cy="132" r="9" />
      </svg>
      <div className="art-label top">⌖ &nbsp; THE NEIGHBOURHOOD BOARD</div>
      <motion.div className="item-note note-lost" animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity }}>
        <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="36" cy="17" r="10" /><path d="m29 24-17 17v6h7v-6h6v-6h6" /><circle cx="36" cy="17" r="2" /></svg>
        <span>LOST</span>
      </motion.div>
      <motion.div className="item-note note-found" animate={{ y: [0, 4, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>
        <svg viewBox="0 0 56 56" aria-hidden="true"><path d="M15 21h26l3 27H12l3-27Z" /><path d="M21 21v-5a7 7 0 0 1 14 0v5M21 30h14M21 36h14M21 42h8" /></svg>
        <span>FOUND</span>
      </motion.div>
      <div className="art-label bottom">⌖ &nbsp; START CLOSE TO HOME</div>
    </motion.div>
  );
}
