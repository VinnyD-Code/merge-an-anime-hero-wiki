import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CodesPage } from "./pages/CodesPage";
import { GearPage } from "./pages/GearPage";
import { GuidesPage } from "./pages/GuidesPage";
import { HeroDetailPage } from "./pages/HeroDetailPage";
import { HeroesPage } from "./pages/HeroesPage";
import { HomePage } from "./pages/HomePage";
import { StagesPage } from "./pages/StagesPage";
import { SummonPage } from "./pages/SummonPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/heroes" element={<HeroesPage />} />
        <Route path="/heroes/:id" element={<HeroDetailPage />} />
        <Route path="/summon" element={<SummonPage />} />
        <Route path="/gear" element={<GearPage />} />
        <Route path="/stages" element={<StagesPage />} />
        <Route path="/guides" element={<GuidesPage />} />
        <Route path="/codes" element={<CodesPage />} />
      </Route>
    </Routes>
  );
}
