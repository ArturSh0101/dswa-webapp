"use client";
import Image from "next/image";
import Container from "./Container";
import robo from "../../public/img/home.png";
import Calendar from "react-calendar";
import { useState } from "react";
import RequestForm from "./requestForm";
import Hourse from "@/utils/helpers/hourse";
import VideoSvg from "@/assets/svg/video";
import RenderTimeOptions from "./RenderTimeOptions";

const Hero: React.FC = () => {
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  minDate.setHours(0, 0, 0, 0);
  const maxDate = new Date();
  const [hourse, setHourse] = useState([]);
  const [data, setData] = useState(new Date());

  maxDate.setMonth(maxDate.getMonth() + 3);
  const [view, setView] = useState<number>(0);

  const handleDateClick = (date: any) => {
    const newDate = new Date(date);
    const result = Hourse.find((i: any) => i.index === newDate.getDay());
    setHourse(result.arr);
    setData(date);
    setView(2);
  };

  const handleTimeClick = (time: string) => {
    const item = +time.split(":")[0];
    const x = new Date(data);
    x.setHours(item);
    setData(x);
    setView(3);
  };

  return (
    <Container className="flex flex-wrap relative mt-[86px]" id="home">
      <div className="flex items-center w-full lg:w-1/2">
        <div className="max-w-2xl mb-8">
          <h1 className="text-2xl font-bold leading-snug tracking-tight text-gray-800 lg:text-[47px] lg:leading-tight xl:leading-tigh">
            Welcome to <span className="text-indigo-500">Diginnovain</span>
          </h1>
          <p className=" text-lg  font-medium mt-4">
            Extracting Varied Data for Informed Decisions: Unifying Insights
            through Holistic Data Fusion
          </p>
          <div className="mt-6 flex flex-row items-center gap-5">
            <div
              className="px-6 py-3 text-base font-semibold text-center cursor-pointer text-white bg-[#719BFF] hover:bg-blue-400 duration-200 rounded-md "
              onClick={() => {
                if (view === 0) {
                  setView(1);
                } else {
                  setView(0);
                }
              }}
            >
              Request Demo
            </div>
            {/* <div className="flex items-center gap-1">
              <VideoSvg />
              <p>Watch Video</p>
            </div> */}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center w-full lg:w-1/2">
        <Image
          src={robo}
          width="616"
          height="617"
          className={"object-cover"}
          alt="Hero Illustration"
          loading="eager"
          placeholder="blur"
        />
      </div>
      <div className="absolute w-full sm:w-auto flex px-1 justify-center right-[50%] top-[50%] translate-y-[-50%] translate-x-[50%]">
        {view === 1 ? (
          <Calendar
            minDate={minDate}
            maxDate={maxDate}
            onChange={handleDateClick}
          />
        ) : view === 2 ? (
          <RenderTimeOptions
            setView={setView}
            handleTimeClick={handleTimeClick}
            hourse={hourse}
          />
        ) : view === 3 ? (
          <RequestForm data={data} setView={setView} />
        ) : null}
      </div>
    </Container>
  );
};

export default Hero;
