'use client'
import { Disclosure } from "@headlessui/react";

interface INaviGation {
  id: number,
  title: string,
  link: string
}

const Navbar = () => {
  const navigation: Array<INaviGation> = [
    {
      id: 1, title: "About us", link: 'about'
    },
    {
      id: 2, title: "Product", link: 'product'
    },
    {
      id: 3, title: "Services", link: 'services'
    },
  ];

  const onNavigate = (link: string) => {
    const elem = document.getElementById(link)
    if (elem) {
      window.scrollTo({
        top: elem.offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="w-full">
      <nav className="container relative flex flex-wrap items-center justify-between p-8 mx-auto lg:justify-between xl:px-0">
        {/* Logo  */}
        <Disclosure>
          {({ open }) => (
            <>
              <div className="flex flex-wrap items-center justify-between w-full lg:w-auto">
                <span className=" space-x-2 text-2xl font-medium text-indigo-500 ">
                  Diginnovain
                </span>
                <Disclosure.Button
                  aria-label="Toggle Menu"
                  className="px-2 py-1 ml-auto text-gray-500 rounded-md lg:hidden hover:text-indigo-500 ">
                  <svg
                    className="w-6 h-6 fill-current"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24">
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
                </Disclosure.Button>

                <Disclosure.Panel className="flex flex-wrap w-full my-5 lg:hidden">
                  <>
                    {navigation.map((item) => (
                      <p key={item.id} onClick={() => onNavigate(item.link)} className="w-full px-4 py-2 -ml-4 cursor-pointer text-gray-500 rounded-md dark:text-gray-300 hover:text-indigo-500 focus:text-indigo-500 focus:bg-indigo-100 dark:focus:bg-gray-800 focus:outline-none">
                        {item.title}
                      </p>
                    ))}

                  </>
                </Disclosure.Panel>
              </div>
            </>
          )}
        </Disclosure>

        {/* menu  */}
        <div className="hidden text-center lg:flex lg:items-center">
          <ul className="items-center justify-end flex-1 pt-6 list-none lg:pt-0 lg:flex">
            {navigation.map((menu, index) => (
              <li className="mr-3 nav__item" key={index}>
                <p key={menu.id} onClick={() => onNavigate(menu.link)} className="inline-block px-4 py-2 text-lg cursor-pointer font-normal text-gray-800 no-underline rounded-md dark:text-gray-200 hover:text-indigo-500">
                  {menu.title}
                </p>
              </li>
            ))}
          </ul>
        </div>

      </nav>
    </div>
  );
}

export default Navbar;
