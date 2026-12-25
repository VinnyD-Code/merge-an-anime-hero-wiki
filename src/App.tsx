import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { wiki } from "./lib/wiki";
import { CodesPage } from "./pages/CodesPage";
import { GuidePage } from "./pages/GuidePage";
import { HeroDetailPage } from "./pages/HeroDetailPage";
import { HeroesPage } from "./pages/HeroesPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { StagesPage } from "./pages/StagesPage";
import { SummonPage } from "./pages/SummonPage";

const SITE = "Merge an Anime Guardian Wiki";

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    const [first, id] = pathname.split("/").filter(Boolean);
    const name = wiki.heroes.find((h) => h.id === id)?.name ?? (first && first[0].toUpperCase() + first.slice(1));
    document.title = name ? `${name} · ${SITE}` : SITE;
  }, [pathname, hash]);
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/heroes" element={<HeroesPage />} />
        <Route path="/heroes/:id" element={<HeroDetailPage />} />
        <Route path="/summon" element={<SummonPage />} />
        <Route path="/stages" element={<StagesPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/codes" element={<CodesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
