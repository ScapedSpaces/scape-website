import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Homepage } from "./pages/Homepage";
import { Services } from "./pages/Services";
import { ProjectGallery } from "./pages/ProjectGallery";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Materials } from "./pages/Materials";
import { Company } from "./pages/Company";
import { Guarantee } from "./pages/Guarantee";
import { Quote } from "./pages/Quote";
import { WesleyCard } from "./pages/WesleyCard";

function SiteLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div style={{ position: "relative", maxWidth: 1600, margin: "0 auto" }}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<ProjectGallery />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/about" element={<Company />} />
            <Route path="/guarantee" element={<Guarantee />} />
            <Route path="/contact" element={<Quote />} />
          </Route>
          <Route path="/wesley" element={<WesleyCard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
