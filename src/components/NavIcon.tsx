const paths: Record<string, string> = {
  "/heroes": "M12 3l7 3v5c0 4.5-2.9 8.3-7 10-4.1-1.7-7-5.5-7-10V6zM12 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4M8.8 16.5c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4",
  "/summon": "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z",
  "/stages": "M6 21V4M6 5h11l-2.5 4L17 13H6",
  "/guide": "M12 6C10 4.5 7 4.5 4 5v13c3-.5 6-.5 8 1 2-1.5 5-1.5 8-1V5c-3-.5-6-.5-8 1v13",
  "/codes": "M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 7v2M14 11v2M14 15v2",
};

export function NavIcon({ to }: { to: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[to]} />
    </svg>
  );
}
