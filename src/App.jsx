import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import LatestReports from "./components/LatestReports";
import DropZonesAndSafety from "./components/DropZonesAndSafety";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <LatestReports />
        <DropZonesAndSafety />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
