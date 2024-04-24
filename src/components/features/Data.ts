import About from "../../../public/images/about.png";
import Product from "../../../public/images/product.png";

import {
    Bullet10Svg,
    Bullet11Svg,
    Bullet12Svg,
    Bullet13Svg,
    Bullet1Svg,
    Bullet2Svg,
    Bullet3Svg,
    Bullet5Svg,
    Bullet6Svg,
    Bullet7Svg,
    Bullet8Svg,
    Bullet9Svg,
} from "@/assets/svg/bullets";
import {JSX} from "react";
import Video from "@/components/features/Video";

type IBullet = {
    title: string;
    desc?: string;
    icon: () => JSX.Element;
};

export interface IBenefit {
    title: string;
    desc: string;
    image?: any;
    bullets?: Array<IBullet>;
    imgPos?: string;
}

const benefitProduct: IBenefit = {
    title: "Product",
    desc: "Diginnovain offers AI-based solutions designed to unlock the power of data insight without the complexities of traditional methods. Our tool breaks down the barriers of technical know-how, ensuring you easily leverage data-driven decisions based on the comprehensive potential of data to deliver a strategic advantage.",
    bullets: [
        {
            title: "Data Extraction: Our advanced algorithms swiftly gather data from websites, removing the need for manual extraction",
            icon: Bullet1Svg,
        },
        {
            title:
                "Structuring: We organize the extracted data into a clear and comprehensible format, ready for analysis",
            icon: Bullet2Svg,
        },
        {
            title: "Automation: Sit back and relax as our automated processes handle the heavy lifting, delivering structured data directly to your fingertips.",
            icon: Bullet3Svg,
        }
    ],
};

const benefitAdvantages: IBenefit = {
    title: "Advantages",
    desc: "A data-extracting product offers benefits like streamlined insights from web sources and efficient, informed decision-making, bolstering business agility and performance. It simplifies data fusion, enhances strategic planning, and provides a user-friendly interface while accommodating various data",
    image: Product,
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

const benefitAbout: IBenefit = {
    title: "About Us",
    desc: `Diginnovain specialize in extracting and structuring web tabular or text data via AI automation, making it easily accessible and understandable. Our cutting-edge technology streamlines the process, providing you with clear and concise data insights at a glance. 
Bid farewell to the hassle of manual data extraction and formatting – with Diginnovain, efficiency is assured.
`,
    image: About,
};

export {benefitProduct, benefitAdvantages, benefitAbout};
