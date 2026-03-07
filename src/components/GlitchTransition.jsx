import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const GLITCH_DURATION = 1.2;

const slices = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  top: `${(i / 12) * 100}%`,
  height: `${100 / 12}%`,
  delay: Math.random() * 0.15,
  direction: Math.random() > 0.5 ? 1 : -1,
  magnitude: Math.floor(Math.random() * 40) + 10,
}));

export default function GlitchTransition({ active, onComplete }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 pointer-events-none overflow-hidden"
          style={{ zIndex: 100 }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onAnimationComplete={() => {
            // handled by timeout in parent
          }}
        >
          {/* Full screen flash */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.8, 0, 0.5, 0, 0.3, 0],
              backgroundColor: [
                "rgba(220,30,30,0)",
                "rgba(220,30,30,0.8)",
                "rgba(0,0,0,0)",
                "rgba(255,255,255,0.4)",
                "rgba(0,0,0,0)",
                "rgba(220,30,30,0.3)",
                "rgba(0,0,0,0)",
              ],
            }}
            transition={{ duration: GLITCH_DURATION, times: [0, 0.08, 0.16, 0.3, 0.45, 0.6, 1] }}
          />

          {/* Horizontal glitch slices */}
          {slices.map((s) => (
            <motion.div
              key={s.id}
              className="absolute left-0 right-0"
              style={{
                top: s.top,
                height: s.height,
                background: `linear-gradient(${s.direction > 0 ? '90deg' : '270deg'}, transparent 0%, rgba(220,30,30,0.15) 50%, transparent 100%)`,
              }}
              initial={{ x: 0, opacity: 0 }}
              animate={{
                x: [0, s.direction * s.magnitude, -s.direction * s.magnitude * 0.6, s.direction * s.magnitude * 0.3, 0],
                opacity: [0, 1, 1, 0.5, 0],
              }}
              transition={{
                duration: GLITCH_DURATION * 0.7,
                delay: s.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Chromatic aberration bars */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={`chr-${i}`}
              className="absolute left-0 right-0"
              style={{
                top: `${20 + i * 25}%`,
                height: "3px",
                background: i === 0
                  ? "rgba(255,0,0,0.6)"
                  : i === 1
                  ? "rgba(0,255,100,0.4)"
                  : "rgba(0,100,255,0.5)",
                mixBlendMode: "screen",
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: [0, 1.2, 0, 0.8, 0],
                opacity: [0, 1, 0, 0.6, 0],
              }}
              transition={{
                duration: GLITCH_DURATION * 0.5,
                delay: 0.1 + i * 0.08,
              }}
            />
          ))}

          {/* Binary noise burst */}
          <motion.div
            className="absolute inset-0 flex flex-wrap items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0, 0.4, 0] }}
            transition={{ duration: GLITCH_DURATION * 0.6, delay: 0.05 }}
          >
            {Array.from({ length: 60 }, (_, i) => (
              <span
                key={i}
                className="font-mono text-xs"
                style={{
                  position: "absolute",
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  color: Math.random() > 0.5 ? "rgba(220,40,40,0.8)" : "rgba(255,255,255,0.5)",
                  textShadow: "0 0 4px rgba(220,40,40,0.6)",
                }}
              >
                {Math.random() > 0.5 ? "1" : "0"}
              </span>
            ))}
          </motion.div>

          {/* Scanline sweep */}
          <motion.div
            className="absolute left-0 right-0"
            style={{
              height: "4px",
              background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.25), transparent)",
              boxShadow: "0 0 20px rgba(220,40,40,0.5)",
            }}
            initial={{ top: "-4px" }}
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: GLITCH_DURATION * 0.8, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}