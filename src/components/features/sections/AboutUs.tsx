import React, {Fragment} from "react";
import Container from "@/components/features/Container";
import Image from "next/image";
import about from "../../../../public/images/about.png";

interface AboutUsProps {
    id: string,
    pos: 'right' | 'left' | 'center';
}

const AboutUs: React.FC<AboutUsProps> = ({
                                             pos,
                                             id,
                                         }) => {
    return (
        <section className={`bg-[#F6F9FE]`} id={id}>
            <Container
                className="flex flex-wrap mb-2 md:mb-20 lg:gap-10 lg:flex-nowrap"
            >
                <div
                    className={`flex items-center justify-center w-full lg:w-1/2 ${
                        pos === "right" ? "lg:order-1" : ""
                    }`}
                >
                    <div>
                        <Image
                            src={about}
                            width="1600"
                            height="1600"
                            alt="Benefits"
                            className={"object-cover"}
                            placeholder="blur"
                        />
                    </div>
                </div>
                <div
                    className={`flex flex-wrap items-center w-full lg:w-1/2 ${
                        pos === "right" ? "lg:justify-end" : ""
                    }`}
                >
                    <div>
                        <div className="flex flex-col w-full mt-4">
                            <h3
                                className={`text-center max-w-2xl mt-3 text-3xl font-bold leading-snug tracking-tight text-[#719BFF] lg:leading-tight lg:text-4xl`}
                            >
                                About Us
                            </h3>

                            <p className="max-w-2xl py-4 text-lg leading-normal text-gray-500 lg:text-xl xl:text-xl ">
                                Diginnovain specialize in extracting and structuring web tabular or text data via AI
                                automation, making it easily accessible and understandable. Our cutting-edge technology
                                streamlines the process, providing you with clear and concise data insights at a glance.
                                Bid farewell to the hassle of manual data extraction and formatting – with Diginnovain,
                                efficiency is assured.
                            </p>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default AboutUs;
