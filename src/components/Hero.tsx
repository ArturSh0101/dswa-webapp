'use client'
import Image from "next/image";
import Container from "./Container";
import robo from "../../public/img/robo.png";
import Calendar from 'react-calendar';
import { useState } from "react";
import RequestForm from "./requestForm"
import Hourse from "@/helpers/hourse"



const Hero: React.FC = () => {
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  minDate.setHours(0, 0, 0, 0);
  const maxDate = new Date();
  const [hourse, setHourse] = useState([])
  const [data, setData] = useState(new Date());

  maxDate.setMonth(maxDate.getMonth() + 3);
  const [view, setView] = useState<number>(0);

  const handleDateClick = (date: any) => {
    const newDate = new Date(date)
    const result = Hourse.find((i: any) => i.index === newDate.getDay())
    setHourse(result.arr)
    setData(date);
    setView(2);
  };

  const handleTimeClick = (time: string) => {
    const item = +time.split(":")[0]
    const x = new Date(data)
    x.setHours(item)
    setData(x);
    setView(3);
  };

  const renderTimeOptions = () => {
    return (

      <div className=" flex flex-col  overflow-hidden left-0 w-full sm:w-[350px] min-h-[250px] h-[450px] border border-gray-300 dark:border-gray-800 bg-gray-50 p-6 shadow-2xl rounded-md sm:max-h-[calc(100vh-120px)]">
        <div
          onClick={() => setView(0)}
          className="absolute w-6 h-6 left-[3px] top-0 text-gray-500">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>{" "}
        </div>
        <h2 className="mb-3">Select a Time:</h2>
        <div className="overflow-scroll flex flex-col gap-3">
          {hourse.map((timeOption: string, index: number) => (
            <div
              className="w-full text-center py-2 cursor-pointer text-white bg-indigo-600 hover:bg-indigo-400 duration-200  "
              key={index}
              onClick={() => handleTimeClick(timeOption)}
            >
              {timeOption}
            </div>
          ))}
        </div>
        <div className="px-7 py-3 mt-3 w-min  text-red-600 rounded-md border-red-600 border focus:outline-none cursor-pointer select-none" onClick={() => setView(1)}>
          Back
        </div>
      </div>
    );
  };

  return (
    <Container className="flex flex-wrap relative">
      <div className="flex items-center w-full lg:w-1/2">
        <div className="max-w-2xl mb-8">
          <h1 className="text-lg font-bold leading-snug tracking-tight text-gray-800 lg:text-3xl lg:leading-tight xl:text-3xl xl:leading-tight dark:text-white">
            Extracting Varied Data for Informed Decisions: Unifying Insights through Holistic Data Fusion
          </h1>
          <div className="mt-6 flex flex-col items-start space-y-3 sm:space-x-4 sm:space-y-0 sm:items-center sm:flex-row">
            <div
              className="px-8 py-4 text-lg font-medium text-center cursor-pointer text-white bg-indigo-600 hover:bg-indigo-400 duration-200 rounded-md " onClick={() => {
                if (view === 0) {
                  setView(1)
                } else {
                  setView(0)
                }
              }}>
              Request Demo
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center w-full lg:w-1/2">
        <div className="">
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
      </div>
      <div className="absolute w-full sm:w-auto flex px-1 justify-center right-[50%] top-[50%] translate-y-[-50%] translate-x-[50%]">
        {view === 1 ? (
          <Calendar
            minDate={minDate}
            maxDate={maxDate}
            onChange={handleDateClick}
          />
        ) : view === 2 ? (
          renderTimeOptions()
        ) : view === 3 ? (
          <RequestForm data={data} setView={setView} />
        ) : null}
      </div>
    </Container>
  );
};

export default Hero;

