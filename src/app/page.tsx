import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { benefitAbout, benefitOne, benefitTwo } from "@/components/Data";
import Benefits from "@/components/Benefits";
import Footer from "@/components/Footer";
import PopupWidget from "@/components/PopupWidget";
import "react-calendar/dist/Calendar.css";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Benefits imgPos="right" colored center data={benefitAbout} id="about" />
      <Benefits data={benefitOne} id="product" />
      <Benefits imgPos="right" data={benefitTwo} id="advantages" />
      <Footer />
      <PopupWidget />
    </>
  );
};

export default Home;
