"use client";
//<<<<<<< Updated upstream
//=======



//>>>>>>> Stashed changes
import { Box } from '@mui/material';
import { styled } from '@mui/system';
import Menu from "./Menu";
import Homeinfo from "./Homeinfo";
import Homefooter from './Homefooter';

const Home: React.FC = () => {
//<<<<<<< Updated upstream

//    return (
//        <div className="px-3 flex flex-wrap relative mt-[75px] bg-[#9dc0fa] pt-[150px]" id="home">
//            <div className="flex items-center w-full lg:w-1/2">
//                <div className="max-w-3xl mb-1">
//                    <h1 className="text-2xl font-bold leading-snug tracking-tight text-gray-800 lg:text-[47px] lg:leading-tight xl:leading-tigh">
//                        Welcome to <span className="text-indigo-500">Diginnovain</span>
//                    </h1>
//                    <h2 className="text-2xl leading-snug tracking-tight text-gray-800 lg:text-[1.2rem] lg:leading-tight xl:leading-tigh">
//                        Automate the Extraction, Scraping, and Structuring of Web Data
//                    </h2>
//                </div>
//            </div>
//            <div className="flex items-center justify-center w-full lg:w-1/2">
//                <p className=" text-lg font-medium mt-4">
//                    Streamline your workflow by implementing automated systems to effortlessly gather, scrape, and
//                    organize data from various websites. With this approach, you can enhance efficiency and accuracy in
//                    collecting and structuring valuable information sourced from the web.
//                </p>
//            </div>
//            <Video src="./videos/intro.mp4" width="100%" height="100%" className={'mt-10'}/>
//        </div>
//    );
//=======>
  return (
    <div>
    <StyledBox>
      <Menu/>
      <Homeinfo/>
      <Homefooter/>
    </StyledBox>
    </div>
  );
};

const StyledBox = styled(Box)({
  backgroundImage: 'url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)',
  backgroundSize:'100%',
  backgroundRepeat:'none'
})

export default Home;
