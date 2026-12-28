import { asset } from "../lib/wiki";

export function EnemyArt({ id, size = 72 }: { id: string; size?: number }) {
  return (
    <span
      className="sprite"
      style={{ width: size, height: size, backgroundImage: `url(${asset(`mob-${id}.png`)})` }}
      aria-hidden="true"
    />
  );
}
