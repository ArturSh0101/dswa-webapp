import React from "react";
import HomeTwoToneIcon from "@mui/icons-material/HomeTwoTone";
import DataUsageTwoToneIcon from "@mui/icons-material/DataUsageTwoTone";
import TrendingUpTwoToneIcon from "@mui/icons-material/TrendingUpTwoTone";
import ContentPasteSearchTwoToneIcon from "@mui/icons-material/ContentPasteSearchTwoTone";
import AutoAwesomeMosaicTwoToneIcon from "@mui/icons-material/AutoAwesomeMosaicTwoTone";
import AutoGraphTwoToneIcon from "@mui/icons-material/AutoGraphTwoTone";

const Homeinfo: React.FC = () => {
  return (
    <div>
      <div className="homeinfo-div-title">
        <h2 className="menuinfo-h2">
          We Offer A Wide Range Of Services And Provide Complete Client
          Satisfication
        </h2>
        <p className="first-p-menuinfo">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque velit
          cum delectus laudantium sequi nostrum ut qui expedita. Culpa, facere?
        </p>
      </div>
      <div className="div-parent-homeinfo">
        <div>
          <h4 className="homeinfo-h4">Enterprise Job Scheduling</h4>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit fuga
            alias placeat doloremque. Iure, inventore!
          </p>
        </div>
        <div>
          <h4 className="homeinfo-h4">Dynamic Workload Automation</h4>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit fuga
            alias placeat doloremque. Iure, inventore!
          </p>
        </div>
        <div>
          <h4 className="homeinfo-h4">AI Cloud Automation</h4>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit fuga
            alias placeat doloremque. Iure, inventore!
          </p>
        </div>
        <div>
          <h4 className="homeinfo-h4">Big Data and Hadoop Automation</h4>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit fuga
            alias placeat doloremque. Iure, inventore!
          </p>
        </div>
        <div>
          <h4 className="homeinfo-h4">Hybrid Cloud File Transfers</h4>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit fuga
            alias placeat doloremque. Iure, inventore!
          </p>
        </div>
        <div>
          <h4 className="homeinfo-h4">AI ChatBots Creation</h4>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit fuga
            alias placeat doloremque. Iure, inventore!
          </p>
        </div>
      </div>
      <div className="div2-homeinfo">
        <h2 className="h2-homeinfo-div2">
          A Straight Forward Structare for Powerful Automation Results.
        </h2>
        <p className="div2-homeinfo-p">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit.
          Reprehenderit quae temporibus eveniet fugiat deleniti repellendus
          rerum tempora aperiam. Impedit blanditiis vitae ratione eius quis a,
          fugit alias reprehenderit facilis sint laudantium dolor incidunt illo
          tempore error, pariatur ab, totam ex.
        </p>
        <button className="div2-homeinfo-btn">READ MORE</button>
      </div>
      <div className="div3-homeinfo">
        <h2 className="homeinfo-div3-h2">
          Message your customers,they'll love you for it.Monitor and chat with
          the visitors on your website using AI Chatbot
        </h2>
        <p className="div2-homeinfo-p">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur
          iusto libero, laboriosam aliquam aliquid quam rem et ipsum adipisci
          neque similique consequuntur fugiat ad nam quasi deleniti natus
          deserunt harum debitis nesciunt est quos illo quae quo? Rerum
          aspernatur dolore error fugit quam aperiam, laudantium numquam saepe
          laborum excepturi doloribus.
        </p>
        <button className="menuinfo-btn1">READ MORE</button>
      </div>
      <div className="div2-homeinfo">
        <h2 className="h2-homeinfo-div2">
          Build beatiful interface & custom test framework in minutes
        </h2>
        <p className="div2-homeinfo-p">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi
          doloribus tempore pariatur ea laudantium enim repellendus consequuntur
          vero. Facere optio ipsum aut rerum magnam officiis quod quidem
          expedita culpa animi temporibus quae error minima inventore
          perspiciatis quaerat libero est non, soluta, excepturi dolores
          possimus? Iusto.
        </p>
        <div className="homeinfo-icons">
          <div><HomeTwoToneIcon style={{ color: "#3964f9" }} />
          <p>Fully Responsive</p></div>
          <div><DataUsageTwoToneIcon style={{ color: "#3964f9" }} />
          <p>Clean & Modern Design</p></div>
          <div><TrendingUpTwoToneIcon style={{ color: "#3964f9" }} />
          <p>Multi-Device Testing</p></div>
          <div><ContentPasteSearchTwoToneIcon style={{ color: "#3964f9" }} />
          <p>Great User Experience</p></div>
          <div><AutoAwesomeMosaicTwoToneIcon style={{ color: "#3964f9" }} />
          <p>Creative Layout</p></div>
          <div><AutoGraphTwoToneIcon style={{ color: "#3964f9" }} />
          <p>100% Fully Responsive</p></div>
        </div>
      </div>
    </div>
  );
};

export default Homeinfo;
