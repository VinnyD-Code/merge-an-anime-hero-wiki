import type { CSSProperties } from "react";
import data from "../data/wiki.json";

export const wiki = data;
export type Hero = (typeof data.heroes)[number];
export type FormKey = "base" | "first" | "final" | "awakened";

export const raritiesTopDown = [...data.rarities].reverse();

export function rarityStyle(name: string): CSSProperties {
  const color = data.rarities.find((r) => r.name === name)?.color ?? "#ccc";
  return { "--rc": color } as CSSProperties;
}

export function formatNum(n: number): string {
  return n.toLocaleString("en-US");
}

export function asset(file: string): string {
  return `${import.meta.env.BASE_URL}sprites/${file}`;
}
