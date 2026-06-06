import React from "react";
import "animate.css";
const Profile: React.FC = () => {
  return (
    <>
      <div className="mt-20 xl:mt-0">
        <div className="w-full text-center">
          <img
            src="../../public/rounded.png"
            alt="Picture of Zakaria IHIRRI"
            className="inline-block cursor-pointer rounded-full xl:mt-10 border-gray-900 ease hover:border-purple-300 shadow-md border-8 h-96 w-96 animate-fade animate-once animate-duration-[500ms] animate-delay-[900ms] animate-ease-linear animate-normal"
          ></img>
        </div>
        <div className="w-full sm:w-11/12 md:w-full lg:w-9/12 mx-auto text-center">
          <div className="p-14 delay2 mt-10 xl:mt-14 text-3xl lg:text-5xl font-semical text-gray-900 animate__animated animate__fadeInUp delay1">
            Hi, I'm <span className="text-purple-500">Zakaria Ihirri.</span> A
            junior software developer. Here you can find what I am working on.
            Made with ❤️.
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
