"use client";
import Image from "next/image";
import Container from "./Container";
import robo from "../../../public/images/home.png";
import Calendar from "react-calendar";
import RequestDemoForm from "./RequestDemoForm";
import RenderTimeOptions from "./RenderTimeOptions";
import Video from "@/components/features/Video";
import intro from "../../../public/videos/intro.mp4"

const Home: React.FC = () => {

    return (
        <Container className="flex flex-wrap relative mt-[86px]" id="home">
            <div className="flex items-center w-full lg:w-1/2">
                <div className="max-w-3xl mb-1">
                    <h1 className="text-2xl font-bold leading-snug tracking-tight text-gray-800 lg:text-[47px] lg:leading-tight xl:leading-tigh">
                        Welcome to <span className="text-indigo-500">Diginnovain</span>
                    </h1>
                    <p className=" text-lg  font-medium mt-4">
                        Extracting Varied Data for Informed Decisions: Unifying Insights
                        through Holistic Data Fusion
                    </p>
                    <Video src="./videos/intro.mp4" width="100%" height="250px" className={'mt-2'}/>
                </div>
            </div>
            <div className="flex items-center justify-center w-full lg:w-1/2">
                <Image
                    src={robo}
                    width="616"
                    height="617"
                    className={"object-cover"}
                    alt="Home Illustration"
                    loading="eager"
                    placeholder="blur"
                />
            </div>
        </Container>
    );
};

export default Home;
