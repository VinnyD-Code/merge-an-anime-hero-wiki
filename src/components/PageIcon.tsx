import { asset, type pages } from "../lib/wiki";

export function PageIcon({ page, size }: { page: (typeof pages)[number]; size: number }) {
  // Sprite icons are 5-frame strips: show the first frame only.
  return page.sprite ? (
    <span className="icon" style={{ width: size, height: size, backgroundImage: `url(${asset(page.icon)})`, backgroundSize: "500% 100%" }} />
  ) : (
    <span className="icon" style={{ width: size, height: size, backgroundImage: `url(${asset(page.icon)})`, backgroundSize: "contain" }} />
  );
}
