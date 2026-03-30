import { useEffect, useState } from "react";

import useGlobalStyles from "./components/Common/useGlobalStyles";
import FallingPetals from "./components/Common/FallingPetals";
import Divider from "./components/Common/Divider";

import HeroSection from "./components/Hero/HeroSection";
import StorySection from "./components/Story/StorySection";
import VenueSection from "./components/Venue/VenueSection";
import Footer from "./components/Footer/Footer";

export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useGlobalStyles();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY || 0); // ✅ safe
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <FallingPetals />

      {/* ✅ PASS SCROLL */}
      <HeroSection scrollY={scrollY} />

      <Divider />
      <StorySection />
      <Divider />
      <VenueSection />
      <Footer />
    </div>
  );
}