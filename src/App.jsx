import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ScrollManager } from "./components/ScrollManager";
import { Homepage } from "./pages/Homepage";
import { Decking } from "./pages/Decking";
import { Pergolas } from "./pages/Pergolas";
import { Lighting } from "./pages/Lighting";
import { Products } from "./pages/Products";
import { Services } from "./pages/Services";
import { ServiceDetail } from "./pages/ServiceDetail";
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
      <a href="#main" className="sx-skip">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/decking" element={<Decking />} />
          <Route path="/pergolas" element={<Pergolas />} />
          <Route path="/lighting" element={<Lighting />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          {/* These three service topics now live on their own pages. */}
          <Route path="/services/composite-decking" element={<Navigate to="/decking" replace />} />
          <Route path="/services/pergolas" element={<Navigate to="/pergolas" replace />} />
          <Route path="/services/garden-lighting" element={<Navigate to="/lighting" replace />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<ProjectGallery />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/about" element={<Company />} />
          <Route path="/guarantee" element={<Guarantee />} />
          <Route path="/contact" element={<Quote />} />
        </Route>
        <Route path="/wesley" element={<WesleyCard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
