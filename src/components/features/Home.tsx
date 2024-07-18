"use client";
import Menu from "./Menu";
import MenuInfo from "./MenuInfo";
import Homeinfo from "./Homeinfo";
import Homefooter from "./Homefooter";


const Home: React.FC = () => {
  return (
    <>
      <div className="home-menuinfo">
        {innerWidth>700?<Menu />:<MenuInfo/>}
        
        <MenuInfo />
      </div>
      <Homeinfo/>
      <Homefooter/>
    </>
  );
};

export default Home;
