"use client";

import React from "react";
import Container from "./Container";
import Facebook from "@/assets/svg/facebook";
import Linkedin from "@/assets/svg/linkedin";
import Youtube from "@/assets/svg/youtube";
import MailSvg from "@/assets/svg/mail";
import onNavigate from "@/utils/helpers/onNavigate";

const Footer = () => {
  return (
    <div className="relative">
      <Container>
        <div className="grid max-w-screen-xl grid-cols-1 gap-10 pt-5 md:pt-10 mx-auto mt-0 md:mt-5 border-t border-gray-100 dark:border-trueGray-700 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <div className="space-x-2 text-3xl font-bold text-[#719BFF]">
              {"Diginnovain"}
            </div>

            <div className="max-w-md mt-4 text-gray-600 flex items-center gap-2">
              <div className="w-[25px] h-[25px] flex items-center justify-center bg-[#719BFF] rounded-[7px]">
                <MailSvg />
              </div>{" "}
              <p>info@diginnovain.com</p>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className=" text-lg font-semibold text-[#719BFF] ">
              Quick Links
            </div>
            <div className="flex justify-between mt-3">
              <div
                className=" text-sm cursor-pointer"
                onClick={() => onNavigate("home")}
              >
                Home
              </div>
              <div
                className=" text-sm cursor-pointer"
                onClick={() => onNavigate("product")}
              >
                Product
              </div>
            </div>
            <div className="flex justify-between mt-3">
              <div
                className=" text-sm cursor-pointer"
                onClick={() => onNavigate("about")}
              >
                About Us
              </div>
              <div
                className=" text-sm cursor-pointer"
                onClick={() => onNavigate("advantages")}
              >
                Advantages
              </div>
            </div>
          </div>
          <div></div>
          <div>
            <div className=" text-lg font-semibold text-[#719BFF]">
              Follow us
            </div>
            <div className="flex mt-5 space-x-5 text-[#719BFF] ">
              <a href="#" target="_blank" rel="noopener">
                <Facebook/>
              </a>
              <a href="https://www.linkedin.com/company/diginnoavin/" target="_blank" rel="noopener">
                <Linkedin/>
              </a>
              <a href="https://www.youtube.com/@Diginnovain" target="_blank" rel="noopener">
                <Youtube/>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 text-sm text-center text-gray-600 ">
          By <span className="text-[#719BFF]">Diginnovain</span> - ©{" "}
          {new Date().getFullYear()} All rights reserved.
        </div>
      </Container>
    </div>
  );
};

export default Footer;
