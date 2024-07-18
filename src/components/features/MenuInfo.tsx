import React from 'react';

const MenuInfo: React.FC = () => {
  return (
    <div className="menuinfo">
      <span className="menuinfo-span">Welcome to <span className="menuinfo-span-digi">Diginnovain</span></span>
      <p className="menuinfo-p1">Automate the Extraction, Scraping, and Structuring of Web Data</p>
      <p className="menuinfo-p2">Streamline your workflow by implementing automated systems to effortlessly gather, scrape, and organize data from various websites. With this approach, you can enhance efficiency and accuracy in collecting and structuring valuable information sourced from the web.</p>
      <div className="menuinfo-div-btn">
        <button className="menuinfo-btn1">GET STARTED</button>
        <button className="menuinfo-btn2">CONTACT US</button>
      </div>
    </div>
  );
};

export default MenuInfo;
