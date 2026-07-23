import Hero from "../sections/Hero/Hero";
import About from "../sections/About/AboutSection";
import Missions from "../sections/Missions/MissionsSection";
import Services from "../sections/Services/ServicesSection";
import AfricaBusinessDay from "../sections/AfricaBusinessDay/AfricaBusinessDay";
import Partners from "../sections/Partners/PartnersSection";
import CTA from "../sections/CTA/CTA";
import Footer from "../sections/Footer/Footer";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";


const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);

      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <About />
      <Missions />
      <Services />
      <AfricaBusinessDay />
      <Partners />
      <CTA />
      <Footer />
    </>
  );
};
export default Home;