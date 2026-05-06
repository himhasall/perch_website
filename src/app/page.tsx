import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import BrandStory from "../components/BrandStory";
import MenuHighlights from "../components/MenuHighlights";
import Locations from "../components/Locations";
import ReserveSection from "../components/ReserveSection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navigation />
      <main>
        <Hero />
        <BrandStory />
        <MenuHighlights />
        <Locations />
        <ReserveSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
