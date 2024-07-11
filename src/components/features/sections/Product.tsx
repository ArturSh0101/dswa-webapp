import React, {Fragment} from "react";
import Container from "@/components/features/Container";
import Bullet from "@/components/features/Bullet";
import {Bullet1Svg, Bullet2Svg, Bullet3Svg} from "@/assets/svg/bullets";
import dynamic from "next/dynamic";


const Video = dynamic(() => import("@/components/features/Video"), { ssr: false });

interface Props {
    id: string,
    pos?: 'right' | 'left' | 'center';
}

const data = {
    desc: "Diginnovain offers AI-based solutions designed to unlock the power of data insight without the complexities of traditional methods. Our tool breaks down the barriers of technical know-how, ensuring you easily leverage data-driven decisions based on the comprehensive potential of data to deliver a strategic advantage.",
    bullets: [
        {
            title: "Data Extraction: Our advanced algorithms swiftly gather data from websites, removing the need for manual extraction",
            icon: Bullet1Svg,
        },
        {
            title:
                "Structuring: We organize the extracted data into a clear and comprehensible format, ready for analysis",
            icon:
            Bullet2Svg,
        },
        {
            title: "Automation: Sit back and relax as our automated processes handle the heavy lifting, delivering structured data directly to your fingertips.",
            icon:
            Bullet3Svg,
        }
    ]
};

const Product: React.FC<Props> = ({
                                      pos,
                                      id,
                                  }) => {
    return (
        <section className={`bg-[#FFFFFF]`} id={id}>
            <Container
                className="flex flex-wrap mb-2 md:mb-20 lg:gap-10 lg:flex-nowrap"
            >

                <div
                    className={`flex items-center justify-center w-full lg:w-1/2 ${
                        pos === "right" ? "lg:order-1" : ""
                    }`}
                >
                    <Video src={'../../../videos/howWorks.mp4'} width="auto" height="200px"/>
                </div>

                <div
                    className={`flex flex-wrap items-center w-full lg:w-1/2 ${
                        pos === "right" ? "lg:justify-end" : ""
                    }`}
                >
                    <div>
                        <div className="flex flex-col w-full mt-4">
                            <h3
                                className={`max-w-2xl mt-3 text-3xl text-center font-bold leading-snug tracking-tight text-[#719BFF] lg:leading-tight lg:text-4xl`}
                            >
                                Product
                            </h3>

                            <p className="max-w-2xl py-4 text-lg leading-normal text-gray-500 lg:text-xl xl:text-xl ">
                                {data.desc}
                            </p>
                        </div>
                        <div className="w-full mt-5">
                            {data.bullets?.map((item, index) => (
                                <Fragment key={index}>
                                    <Bullet title={item.title} icon={item.icon}>
                                        {data.desc}
                                    </Bullet>
                                </Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default Product;
