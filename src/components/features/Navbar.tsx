"use client";
import LogoSvg from "@/assets/svg/logo";
import { navigation } from "@/utils/constants";
import onNavigate from "@/utils/helpers/onNavigate";
import { useEffect, useLayoutEffect, useState } from "react";

const Navbar = () => {
  const [checkedLink, setCheckedLink] = useState("");
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const windowScrollPosition = window.scrollY;

    navigation.forEach(({ link }: { link: string }) => {
      const element = document.getElementById(link);

      if (element) {
        if (windowScrollPosition >= element.offsetTop - 86) {
          if (checkedLink !== link) setCheckedLink(link);
          return;
        }
      }
    });
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const windowScrollPosition = window.scrollY;

      for (let i = navigation.length - 1; i >= 0; i--) {
        const element = document.getElementById(navigation[i].link);
        if (element && windowScrollPosition >= element.offsetTop - 86) {
          setCheckedLink(navigation[i].link);
          return;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navigation]);

  return (
    <nav className="fixed w-full bg-white  top-0 z-50 px-2 ">
      <div className="container relative bg-white flex items-center justify-between w-full mx-auto z-20 py-5">
        <LogoSvg />
        <div className="flex  lg:hidden items-center gap-1">
          <div
            className="px-2 py-1 ml-aut rounded-md lg:hidden cursor-pointer"
            onClick={() => setOpen((prev) => !prev)}
          >
            <svg
              className="w-6 h-6 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              {open && (
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
                />
              )}
              {!open && (
                <path
                  fillRule="evenodd"
                  d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
                />
              )}
            </svg>
          </div>
        </div>
        <div className="hidden text-center lg:flex lg:items-center">
          <ul className="items-center justify-end flex-1 pt-6 list-none lg:pt-0 lg:flex">
            {navigation.map((menu, index) => (
              <li className="mr-3 nav__item" key={index}>
                <p
                  key={menu.id}
                  onClick={() => onNavigate(menu.link)}
                  className={`inline-block px-4 py-1 text-lg cursor-pointer font-bold ${
                    menu.link === checkedLink &&
                    " text-blue-400 border-b-4 border-[#719BFF]"
                  }`}
                >
                  {menu.title}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div
        className={`fixed ${
          open ? "top-[86px]" : "top-[-86px]"
        } lg:hidden w-full flex flex-col items-center gap-1 z-10 bg-white duration-200`}
      >
        {navigation.map((item) => (
          <p
            key={item.id}
            onClick={() => {
              setOpen(false);
              onNavigate(item.link);
            }}
            className={`w-min whitespace-nowrap py-2 font-bold ${
              item.link === checkedLink && " text-[#719BFF]"
            }`}
          >
            {item.title}
          </p>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
