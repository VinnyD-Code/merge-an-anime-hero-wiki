import { asset } from "../lib/wiki";

/** The game's own currency art, sized to sit in a line of text. */
export function Icon({ name, size = 18 }: { name: "star" | "coin"; size?: number }) {
  return <img className="ico" src={asset(`${name}.png`)} alt={name === "star" ? "Summon Stars" : "Coins"} width={size} height={size} />;
}
