import React from "react";

const NavBar: React.FC = () => {
  return (
    <>
      <nav
        id="navsc"
        className="fixed hidden md:block lg:block duration-500 ease shadow left-0 w-full p-4 text-gray-900 z-40 top:0px bg-purple-400"
      >
        <div className="w-full sm:w-11/12 md:w-full lg:w-9/12 mx-auto">
          <a
            href="#top"
            className="inline-block rounded-md xl:mr-6 border-4 border-gray-900 text-gray-900 select-none p-2 text-2xl xl:text-3xl font-extrabold animate-fade-down animate-once animate-duration-[900ms] animate-ease-linear animate-normal "
          >
            ZI
          </a>
          <a
            href="#projects"
            className="inline-block ml-6 mr-3 text-2xl xl:text-3xl cursor-pointer font-extrabolt animate-fade-down animate-once animate-duration-[900ms] animate-ease-linear animate-normal animate-delay-300 underline--magical"
          >
            Projects
          </a>
          <a
            href="#technologies"
            className="inline-block ml-6 mr-3 text-2xl xl:text-3xl cursor-pointer font-extrabolt animate__animated animate__fadeInDown underline--magical animate-fade-down animate-once animate-duration-[900ms] animate-delay-[400ms] animate-ease-linear animate-normal "
          >
            Technologies
          </a>
          <a
            href="#contactme"
            className="inline-block ml-6 mr-3 float-right text-2xl xl:text-3xl cursor-pointer border-4 px-2 xl:px-4 p-2 border-gray-900 hover:bg-gray-900 hover:text-gray-50 rounded-md font-extrabold animate__animated animate__fadeInDown animate-fade-down animate-once animate-duration-[900ms] animate-delay-[600ms] animate-ease-linear animate-normal transition-all ease-out duration-500  "
          >
            Contact Me!
          </a>
        </div>
      </nav>
      <div className="h-6 fixed z-50 md:relative block w-full bg-purple-400"></div>
      <div className="xl:p-20 pt-10 xl:pb-22 font-cal">
        <div className="w-full sm:w-11/12 md:w-full lg:w-9/12 mx-auto">
          <span className="hidden md:block lg:block">
            <a href="#top">
              <span className="inline-block rounded-md xl:mr-6 border-4 border-gray-900 text-gray-900 select-none p-2 text-2xl xl:text-3xl font-extrabold animate-fade-down animate-once animate-duration-[900ms] animate-ease-linear animate-normal ">
                ZI
              </span>
            </a>
            <a
              href="#projects"
              className="inline-block ml-6 mr-3 text-2xl xl:text-3xl cursor-pointer font-extrabolt animate-fade-down animate-once animate-duration-[900ms] animate-ease-linear animate-normal animate-delay-300 underline--magical"
            >
              Projects
            </a>
            <a
              href="#technologies"
              className="inline-block ml-6 mr-3 text-2xl xl:text-3xl cursor-pointer font-extrabolt animate__animated animate__fadeInDown underline--magical animate-fade-down animate-once animate-duration-[900ms] animate-delay-[400ms] animate-ease-linear animate-normal "
            >
              Technologies
            </a>
            <a
              href="#contactme"
              className="inline-block ml-6 mr-3 float-right text-2xl xl:text-3xl cursor-pointer border-4 px-2 xl:px-4 p-2 border-gray-900 hover:bg-gray-900 hover:text-gray-50 rounded-md font-extrabold animate__animated animate__fadeInDown animate-fade-down animate-once animate-duration-[900ms] animate-delay-[600ms] animate-ease-linear animate-normal transition-all ease-out duration-500  "
            >
              Contact Me!
            </a>
          </span>
        </div>
      </div>
    </>
  );
};

export default NavBar;
