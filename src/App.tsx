import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CodesPage } from "./pages/CodesPage";
import { GuidePage } from "./pages/GuidePage";
import { HeroDetailPage } from "./pages/HeroDetailPage";
import { HeroesPage } from "./pages/HeroesPage";
import { HomePage } from "./pages/HomePage";
import { StagesPage } from "./pages/StagesPage";
import { SummonPage } from "./pages/SummonPage";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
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
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
