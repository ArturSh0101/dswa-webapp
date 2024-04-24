import Image from "next/image";
import React, {Fragment} from "react";
import Container from "./Container";
import Benefit from "./Benefit";
import {IBenefit} from "./Data";
import Video from "@/components/features/Video";

interface BenefitsProps {
    imgPos?: string;
    id: string;
    data: IBenefit;
    center?: boolean;
    colored?: boolean;
    videoUrl?: string
}

const Benefits: React.FC<BenefitsProps> = ({
                                               imgPos,
                                               id,
                                               data,
                                               center,
                                               colored,
                                               videoUrl,
                                           }) => {
    return (
        <div className={`${colored && "bg-[#F6F9FE]"} `}>
            <Container
                id={id}
                className="flex flex-wrap mb-2 md:mb-20 lg:gap-10 lg:flex-nowrap"
            >
                {data.image && <div
                    className={`flex items-center justify-center w-full lg:w-1/2 ${
                        imgPos === "right" ? "lg:order-1" : ""
                    }`}
                >
                    <div>
                        <Image
                            src={data.image}
                            width="1600"
                            height="1600"
                            alt="Benefits"
                            className={"object-cover"}
                            placeholder="blur"
                            blurDataURL={data.image.src}
                        />
                    </div>
                </div>}

                {videoUrl && !data.image &&
                    <div
                        className={`flex items-center justify-center w-full lg:w-1/2 ${
                            imgPos === "right" ? "lg:order-1" : ""
                        }`}
                    >
                        <Video src={videoUrl} width="auto" height="200px"/>
                    </div>
                }

                <div
                    className={`flex flex-wrap items-center w-full lg:w-1/2 ${
                        data.imgPos === "right" ? "lg:justify-end" : ""
                    }`}
                >
                    <div>
                        <div className="flex flex-col w-full mt-4">
                            <h3
                                className={`max-w-2xl mt-3 text-3xl ${
                                    center && "text-center"
                                } font-bold leading-snug tracking-tight text-[#719BFF] lg:leading-tight lg:text-4xl`}
                            >
                                {data.title}
                            </h3>

                            <p className="max-w-2xl py-4 text-lg leading-normal text-gray-500 lg:text-xl xl:text-xl ">
                                {data.desc}
                            </p>
                            {videoUrl && data.image && <Video src={videoUrl} width="auto" height="200px"/>}
                        </div>
                        <div className="w-full mt-5">
                            {data?.bullets?.map((item, index) => (
                                <Fragment key={index}>
                                    <Benefit title={item.title} icon={item.icon}>
                                        {item.desc}
                                    </Benefit>
                                </Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Benefits;
