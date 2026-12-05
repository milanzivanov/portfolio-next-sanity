"use client";

import { PropsWithChildren } from "react";
import { motion, useReducedMotion } from "framer-motion";

type TitleProps = PropsWithChildren<{
  size?: "sm" | "md" | "lg" | "xl";
  text?: "uppercase" | "lowercase" | "capitalize";
  bold?: "normal" | "bold" | "semibold" | "extrabold";
}>;

const sizeClasses = {
  sm: "text-xl md:text-2xl lg:text-3xl",
  md: "text-2xl md:text-3xl lg:text-4xl",
  lg: "text-2xl md:text-4xl lg:text-5xl",
  xl: "text-3xl md:text-5xl lg:text-6xl"
};

const boldClasses = {
  normal: "font-normal",
  bold: "font-bold",
  semibold: "font-semibold",
  extrabold: "font-extrabold"
};

export function Title({
  children,
  size = "md",
  text = "capitalize",
  bold = "bold"
}: TitleProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.h1
      initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
      className={`font-display ${sizeClasses[size]} ${text} ${boldClasses[bold]} tracking-heading text-black dark:text-white`}
    >
      {children}
    </motion.h1>
  );
}
