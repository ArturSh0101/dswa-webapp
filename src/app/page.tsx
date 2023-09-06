import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import SectionTitle from "../components/SectionTitle";
import { benefitOne, benefitTwo } from "../components/Data";
import Benefits from "../components/Benefits";
import Footer from "../components/Footer";
import PopupWidget from "../components/PopupWidget";
import 'react-calendar/dist/Calendar.css';

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <SectionTitle
                title="About us">
                Welcome to Diginnovain.com where the art of data mastery through AI drives our commitment to extracting different types of data from different sources, bringing it into one format, and creating historical data for business insight.
            </SectionTitle>
            <Benefits data={benefitOne} id="product" />
            <Benefits imgPos="right" data={benefitTwo} id="services" />
            <Footer />
            <PopupWidget />
        </>
    );
}

export default Home;
