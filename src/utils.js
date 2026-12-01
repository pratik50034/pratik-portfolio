import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const RESUME_LINK = "https://drive.google.com/file/d/1rqrPssxFjE446GyYDmtZeAisXP6sUmYq/view?usp=sharing";





