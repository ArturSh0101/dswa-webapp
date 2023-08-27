import React from "react";
import Container from "./Container";
import Twitter from "@/assets/svg/twitter";
import Instagram from "@/assets/svg/instagram";
import Facebook from "@/assets/svg/facebook";
import Linkedin from "@/assets/svg/linkedin";

const Footer = () => {

    return (
        <div className="relative">
            <Container>
                <div
                    className="grid max-w-screen-xl grid-cols-1 gap-10 pt-10 mx-auto mt-5 border-t border-gray-100 dark:border-trueGray-700 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <div className="space-x-2 text-2xl font-medium text-indigo-500">
                            {" "}
                            Diginovain
                        </div>

                        <div className="max-w-md mt-4 text-gray-500 dark:text-gray-400">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                            been the industry's standard dummy text ever since the 1500s,
                        </div>

                    </div>

                    <div>

                    </div>
                    <div>

                    </div>
                    <div className="">
                        <div>Follow us</div>
                        <div className="flex mt-5 space-x-5 text-gray-400 dark:text-gray-500">
                            <a
                                href="https://twitter.com/web3templates"
                                target="_blank"
                                rel="noopener">
                                <span className="sr-only">Twitter</span>
                                <Twitter/>
                            </a>
                            <a
                                href="https://facebook.com/web3templates"
                                target="_blank"
                                rel="noopener">
                                <span className="sr-only">Facebook</span>
                                <Facebook/>
                            </a>
                            <a
                                href="https://instagram.com/web3templates"
                                target="_blank"
                                rel="noopener">
                                <span className="sr-only">Instagram</span>
                                <Instagram/>
                            </a>
                            <a
                                href="https://linkedin.com/"
                                target="_blank"
                                rel="noopener">
                                <span className="sr-only">Linkedin</span>
                                <Linkedin/>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-10 text-sm text-center text-gray-600 dark:text-gray-400">
                    By Diginovain - © {new Date().getFullYear()} All rights reserved.
                </div>
            </Container>
        </div>
    );
}


export default Footer;



