import Home from "../components/features/Home";
import Navbar from "../components/features/Navbar";
import Footer from "../components/features/Footer";
import PopupWidget from "../components/features/PopupWidget";
import "react-calendar/dist/Calendar.css";
import Main from "@/components/features/Main";

const Page = () => {
    return (
        <>
            <Navbar/>
            <Home/>
            <Main/>
            <Footer/>
            <PopupWidget/>
        </>
    );
};

export default Page;
