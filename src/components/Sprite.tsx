import type { CSSProperties } from "react";
import { asset, type FormKey } from "../lib/wiki";

/** An idle animation from the game: a 5-frame strip of 64px cells. Awakened wears the final form. */
export function Sprite({ id, form = "final", size = 128, label }: { id: string; form?: FormKey; size?: number; label?: string }) {
  const art = form === "awakened" ? "final" : form;
  const style = { "--px": `${size}px`, backgroundImage: `url(${asset(`${id}-${art}.png`)})` } as CSSProperties;
  return (
    <span
      className={form === "awakened" ? "sprite awakened" : "sprite"}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
