import Home from "../components/features/Home";
import Navbar from "../components/features/Navbar";
import {benefitAbout, benefitAdvantages, benefitProduct} from "../components/features/Data";
import Benefits from "../components/features/Benefits";
import Footer from "../components/features/Footer";
import PopupWidget from "../components/features/PopupWidget";
import "react-calendar/dist/Calendar.css";

const Page = () => {
    return (
        <>
            <Navbar/>
            <Home/>
            <Benefits
                imgPos="right"
                colored
                center
                data={benefitAbout}
                id="about"
                videoUrl={'../../../videos/howWorks.mp4'}
            />
            <Benefits data={benefitProduct} id="product"/>
            <Benefits imgPos="right" data={benefitAdvantages} id="advantages"/>
            <Footer/>
            <PopupWidget/>
        </>
    );
};

export default Page;
