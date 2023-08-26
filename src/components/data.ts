import {
  FaceSmileIcon,
  ChartBarSquareIcon,
  CursorArrowRaysIcon,
  DevicePhoneMobileIcon,
  AdjustmentsHorizontalIcon,
  SunIcon,
} from "@heroicons/react/24/solid";

import benefitOneImg from "../../public/img/benefit-one.png";
import benefitTwoImg from "../../public/img/benefit-two.png";

type BulletT = {
  title: string,
  desc: string,
  icon: any,
}

export type BenefitT = {
  title: string,
  desc: string,
  image: import("next/image").StaticImageData
  bullets: Array<BulletT>,
  imgPos?: string
}

const benefitOne: BenefitT = {
  title: "Product",
  desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  image: benefitOneImg,
  bullets: [
    {
      title: "Understand your customers",
      desc: "Then explain the first point breifly in one or two lines.",
      icon: FaceSmileIcon,
    },
    {
      title: "Improve acquisition",
      desc: "Here you can add the next benefit point.",
      icon: ChartBarSquareIcon,
    },
    {
      title: "Drive customer retention",
      desc: "This will be your last bullet point in this section.",
      icon: CursorArrowRaysIcon,
    },
  ],
};

const benefitTwo: BenefitT = {
  title: "Services",
  desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  image: benefitTwoImg,
  bullets: [
    {
      title: "Mobile Responsive Template",
      desc: "Nextly is designed as a mobile first responsive template.",
      icon: DevicePhoneMobileIcon,
    },
    {
      title: "Powered by Next.js & TailwindCSS",
      desc: "This template is powered by latest technologies and tools.",
      icon: AdjustmentsHorizontalIcon,
    },
    {
      title: "Dark & Light Mode",
      desc: "Nextly comes with a zero-config light & dark mode. ",
      icon: SunIcon,
    },
  ],
};


export { benefitOne, benefitTwo };
