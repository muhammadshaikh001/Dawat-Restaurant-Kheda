import { useEffect } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import About from "./components/About";
import Menu from "./components/Menu";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import LocationContact from "./components/LocationContact";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import StickyMobileBar from "./components/StickyMobileBar";
import { business } from "./data/business";

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: business.name,
  servesCuisine: ["Indian", "BBQ", "Seafood", "Tandoori"],
  priceRange: business.priceRange,
  telephone: business.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address,
    addressLocality: "Kajipura",
    addressRegion: "Gujarat",
    postalCode: "387120",
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
  },
  servesMode: business.services,
};

export default function App() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="font-body antialiased" style={{backgroundColor: '#111111', color: '#F5F0E8'}}>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Menu />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <FAQ />
        <LocationContact />
        <FinalCTA />
      </main>
      <div className="lg:hidden h-16" aria-hidden="true" />
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
