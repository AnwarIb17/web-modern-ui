"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

/**
 * Animasi masuk yang andal: dipicu saat komponen mount, bukan lewat
 * IntersectionObserver, sehingga konten tidak pernah tertinggal tak terlihat
 * (misalnya saat pengguna membuka tautan anchor langsung ke sebuah bagian).
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
