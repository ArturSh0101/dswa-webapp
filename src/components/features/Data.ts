import About from "../../../public/images/about.png";
import Product from "../../../public/images/product.png";
import Advantage from "../../../public/images/advantage.png";

import {
  Bullet10Svg,
  Bullet11Svg,
  Bullet12Svg,
  Bullet13Svg,
  Bullet1Svg,
  Bullet2Svg,
  Bullet3Svg,
  Bullet4Svg,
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
  image: any;
  bullets?: Array<IBullet>;
  imgPos?: string;
}

const benefitProduct: IBenefit = {
  title: "Product",
  desc: "Diginnovain offers AI-based solutions designed to unlock the power of data insight without the complexities of traditional methods. Our tool breaks down the barriers of technical know-how, ensuring you easily leverage data-driven decisions based on the comprehensive potential of data to deliver a strategic advantage. With our product, you can:",
  image: Product,
  bullets: [
    {
      title: "Extract tabular, non-tabular data",
      icon: Bullet1Svg,
    },
    {
      title:
        "Get data from different sources such as pdf, excel, csv, docx, images",
      icon: Bullet2Svg,
    },
    {
      title: "Data Cleaning, Standardization, Classification, Sorting",
      icon: Bullet3Svg,
    },
    {
      title: "Marge data for making historical data",
      icon: Bullet4Svg,
    },
  ],
};

const benefitAdvantages: IBenefit = {
  title: "Advantages",
  desc: "A data extracting product offers benefits like streamlined insights from diverse data sources and efficient, informed decision-making, bolstering business agility and performance. It simplifies data fusion, enhances strategic planning, and provides a user-friendly interface while accommodating various data ",
  image: Advantage,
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
      title: "Enhanced Strategic Planning",
      icon: Bullet8Svg,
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
    {
      title: "Various data format integration",
      icon: Bullet13Svg,
    },
  ],
};

const benefitAbout: IBenefit = {
  title: "About Us",
  desc: `Welcome to Diginnovain.com where the art of data mastery through AI
    drives our commitment to extracting different types of data from
    different sources, bringing it into one format, and creating historical
    data for business insight.`,
  image: About,
};

export { benefitProduct, benefitAdvantages, benefitAbout };
