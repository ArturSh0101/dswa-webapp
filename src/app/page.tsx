import Home from "@/components/Home";
import Navbar from "@/components/Navbar";
import {benefitAbout, benefitAdvantages, benefitProduct} from "@/components/Data";
import Benefits from "@/components/Benefits";
import Footer from "@/components/Footer";
import PopupWidget from "@/components/PopupWidget";
import "react-calendar/dist/Calendar.css";

const Page = () => {
  return (
    <>
      <Navbar />
      <Home />
      <Benefits imgPos="right" colored center data={benefitAbout} id="about" />
      <Benefits data={benefitProduct} id="product" />
      <Benefits imgPos="right" data={benefitAdvantages} id="advantages" />
      <Footer />
      <PopupWidget />
    </>
  );
};

export default Page;
