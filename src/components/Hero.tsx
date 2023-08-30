import Image from "next/image";
import Container from "./Container";
import robo from "../../public/img/robo.png";

const Hero = () => {
  return (
    <>
      <Container className="flex flex-wrap ">
        <div className="flex items-center w-full lg:w-1/2">
          <div className="max-w-2xl mb-8">
            <h1 className="text-lg font-bold leading-snug tracking-tight text-gray-800 lg:text-3xl lg:leading-tight xl:text-3xl xl:leading-tight dark:text-white">
              Extracting Varied Data for Informed Decisions: Unifying Insights through Holistic Data Fusion
            </h1>
            <div className="mt-6 flex flex-col items-start space-y-3 sm:space-x-4 sm:space-y-0 sm:items-center sm:flex-row">
              <div
                className="px-8 py-4 text-lg font-medium text-center cursor-pointer text-white bg-indigo-600 hover:bg-indigo-400 duration-200 rounded-md ">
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
      </Container>
      </>
  );
}

export default Hero;