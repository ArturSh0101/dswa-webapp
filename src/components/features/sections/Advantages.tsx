import React, {Fragment} from "react";
import Container from "@/components/features/Container";
import Bullet from "@/components/features/Bullet";
import {
    Bullet10Svg,
    Bullet11Svg,
    Bullet12Svg,
    Bullet5Svg,
    Bullet6Svg,
    Bullet7Svg,
    Bullet9Svg
} from "@/assets/svg/bullets";
import product from "../../../../public/images/product.png";
import Image from "next/image";

interface Props {
    id: string,
    pos?: 'right' | 'left' | 'center';
}

const data = {
    title: "Advantages",
    desc: "A data-extracting product offers benefits like streamlined insights from web sources and efficient, informed decision-making, bolstering business agility and performance. It simplifies data fusion, enhances strategic planning, and provides a user-friendly interface while accommodating various data",
    bullets: [
        {
            title: "Simplified Data Insight",
            icon: Bullet5Svg,
        },
        {
            title: "Holistic Data Fusion",
            icon: Bullet6Svg,
        },
        {
            title: " Time and Resource Savings",
            icon: Bullet7Svg,
        },
        {
            title: "User-friendly interface",
            icon: Bullet9Svg,
        },
        {
            title: "Not Complexity",
            icon: Bullet10Svg,
        },
        {
            title: "Real-time Agility",
            icon: Bullet11Svg,
        },
        {
            title: "Data-driven decision",
            icon: Bullet12Svg,
        },
    ],
};

const Advantages: React.FC<Props> = ({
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
                    <div>
                        <Image
                            src={product}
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
                                className={`max-w-2xl mt-3 text-3xl text-center font-bold leading-snug tracking-tight text-[#719BFF] lg:leading-tight lg:text-4xl`}
                            >
                                Advantages
                            </h3>

                            <p className="max-w-2xl py-4 text-lg leading-normal text-gray-500 lg:text-xl xl:text-xl ">
                                {data.desc}
                            </p>
                        </div>
                        <div className="w-full mt-5">
                            {data?.bullets?.map((item, index) => (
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

export default Advantages;
