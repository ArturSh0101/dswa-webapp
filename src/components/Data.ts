import {
    FaceSmileIcon,
    ChartBarSquareIcon,
    CursorArrowRaysIcon,
} from "@heroicons/react/24/solid";

import benefitOneImg from "../../public/img/product.png";
import benefitTwoImg from "../../public/img/advantages.png";

type IBullet = {
    title: string,
    desc?: string,
    icon: any,
}

export interface IBenefit {
    title: string,
    desc: string,
    image: import("next/image").StaticImageData
    bullets: Array<IBullet>,
    imgPos?: string
}

const benefitOne: IBenefit = {
    title: "Product",
    desc: "Diginnovain offers AI-based solutions designed to unlock the power of data insight without the complexities of traditional methods. Our tool breaks down the barriers of technical know-how, ensuring you easily leverage data-driven decisions based on the comprehensive potential of data to deliver a strategic advantage. With our product, you can:",
    image: benefitOneImg,
    bullets: [
        {
            title: "Extract tabular, non-tabular data",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Get data from different sources such as pdf, excel, csv, docx, images",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Data Cleaning, Standardization, Classification, Sorting",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Marge data for making historical data",
            icon: CursorArrowRaysIcon,
        },
    ],
};

const benefitTwo: IBenefit = {
    title: "Advantages",
    desc: "A data extracting product offers benefits like streamlined insights from diverse data sources and efficient, informed decision-making, bolstering business agility and performance. It simplifies data fusion, enhances strategic planning, and provides a user-friendly interface while accommodating various data ",
    image: benefitTwoImg,
    bullets: [
        {
            title: "Simplified Data Insight",
            icon: FaceSmileIcon,
        },
        {
            title: "Holistic Data Fusion",
            icon: ChartBarSquareIcon,
        },
        {
            title: " Time and Resource Savings",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Enhanced Strategic Planning",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "User-friendly interface",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Not Complexity",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Real-time Agility",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Data-driven decision",
            icon: CursorArrowRaysIcon,
        },
        {
            title: "Various data format integration",
            icon: CursorArrowRaysIcon,
        },
    ],
};


export {benefitOne, benefitTwo};
