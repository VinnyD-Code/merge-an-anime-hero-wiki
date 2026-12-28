import type { CSSProperties } from "react";
import data from "../data/wiki.json";

export const wiki = data;
export type Hero = (typeof data.heroes)[number];
export type FormKey = "base" | "first" | "final" | "awakened";

export const UPDATED = "Dec 27, 2026";
/** The game's Roblox page. The "Play on Roblox" links stay hidden while this is empty. */
export const PLAY_URL: string = "";
export const raritiesTopDown = [...data.rarities].reverse();
/** Rarest first, the order every list and the previous/next links use. */
export const heroesByRarity = raritiesTopDown.flatMap((r) => data.heroes.filter((h) => h.rarity === r.name));

export const pages = [
  { to: "/heroes", title: "Heroes", icon: "straw-final.png", sprite: true, text: `All ${data.heroes.length} heroes: forms, HP, ATK and skills.` },
  { to: "/summon", title: "Summon", icon: "altar5.png", sprite: false, text: "Altar odds for LV1 to LV5 and the guarantees." },
  { to: "/stages", title: "Stages", icon: "mob-viper_sage.png", sprite: true, text: `World 1: ${data.stages.length} stages, ninja enemies and bosses.` },
  { to: "/guide", title: "Guide", icon: "telepath-final.png", sprite: true, text: "Merging, upgrades, Awakened and copies needed." },
  { to: "/codes", title: "Codes", icon: "notebook-final.png", sprite: true, text: "How to redeem, and every announced code." },
];

/** How a support helps the team; null for everyone else. */
export function supportOf(h: Hero): "Heals" | "Shields" | null {
  const kind = "support" in h ? h.support : null;
  return kind === "heal" ? "Heals" : kind === "shield" ? "Shields" : null;
}

/** Regular enemies have no names on screen in game; these describe their art. */
export const ENEMY: Record<string, string> = { rogue: "Rogue ninja", serpent: "Serpent", cloud: "Cloud rogue" };

export function rarityStyle(name: string): CSSProperties {
  const color = data.rarities.find((r) => r.name === name)?.color;
  return (color ? { "--rc": color } : {}) as CSSProperties;
}

export function rarityOf(name: string) {
  return data.rarities.find((r) => r.name === name)!;
}

export function formatNum(n: number): string {
  return n.toLocaleString("en-US");
}

export function asset(file: string): string {
  return `${import.meta.env.BASE_URL}sprites/${file}`;
}
