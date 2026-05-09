import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import BottomNav from "./components/layout/BottomNav";
import Hero from "./components/sections/Hero";
import Connectivity from "./components/sections/Connectivity";
import ProductGallery from "./components/sections/ProductGallery";
import HealthManagement from "./components/sections/HealthManagement";
import TechSpecs from "./components/sections/TechSpecs";
import FinalCTA from "./components/sections/FinalCTA";

function App() {
  return (
    <div className="flex flex-col min-h-screen pb-24 md:pb-0">
      <Header />
      
      <main className="flex-grow pt-14 px-safe-margin md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-12 md:gap-24 mt-8">
        <Hero />
        <Connectivity />
        <ProductGallery />
        <HealthManagement />
        <TechSpecs />
        <FinalCTA />
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}

export default App;
