import wiki from "../data/wiki.json";

export type Wiki = typeof wiki;
export type Hero = Wiki["heroes"][number];
export type Stage = Wiki["stages"][number];

export { wiki };

export const RARITY_ORDER = ["Legendary", "Epic", "Rare", "Uncommon", "Common"] as const;

export function rarityColor(name: string): string {
  return wiki.rarities.find((r) => r.name === name)?.color ?? "#ccc";
}

export function formatNum(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function heroById(id: string): Hero | undefined {
  return wiki.heroes.find((h) => h.id === id);
}

export type SearchHit = {
  href: string;
  title: string;
  detail: string;
  kind: string;
};

export function searchWiki(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];

  for (const hero of wiki.heroes) {
    const skill = hero.awakenedSkill;
    const hay = [
      hero.name,
      hero.rarity,
      hero.role,
      hero.roleLine,
      skill.name,
      skill.desc,
      ...hero.line.map((job) => `${job.title} ${job.awakenedTitle} ${job.ability?.desc ?? ""}`),
    ]
      .join(" ")
      .toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        href: `/heroes/${hero.id}`,
        title: hero.name,
        detail: `${hero.rarity} · ${skill.name}`,
        kind: "Hero",
      });
    }
  }

  for (const ability of Object.values(wiki.abilities)) {
    if (`${ability.tag} ${ability.desc}`.toLowerCase().includes(q)) {
      hits.push({
        href: "/heroes",
        title: ability.tag,
        detail: ability.desc,
        kind: "Skill",
      });
    }
  }

  for (const stage of wiki.stages) {
    const hay = `${stage.label} chapter ${stage.chapter} ${stage.variety?.tag ?? ""} ${stage.variety?.desc ?? ""} ${stage.isBoss ? "boss" : ""} ${stage.elite ? "elite" : ""}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        href: `/stages#${stage.label}`,
        title: `Stage ${stage.label}`,
        detail: stage.isBoss ? "Boss gate" : stage.elite ? "Elite stage" : "World 1",
        kind: "Stage",
      });
    }
  }

  if ("gear ore bosses".includes(q) || q.includes("gear") || q.includes("ore")) {
    hits.push({
      href: "/gear",
      title: "Gear and Ore",
      detail: wiki.gear.tip,
      kind: "Gear",
    });
  }

  if ("summon altar odds pity stars".includes(q) || q.includes("summon") || q.includes("altar")) {
    hits.push({
      href: "/summon",
      title: "Summon Altar",
      detail: "Altar levels, odds, and pity",
      kind: "Summon",
    });
  }

  return hits.slice(0, 12);
}
