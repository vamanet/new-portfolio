import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";
import Social from "@/components/Social"
import Photo from "@/components/Photo"

import React from "react";
import { section } from "framer-motion/client";

const Home = () => {
  return (
    <section>
      <div className="container mx-auto h-full ">
        <div className="div flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pd-24">
          {/* text */}
          <div className="text-center xl:text-left">
            <span className="text-xl">Software Developer</span>
            <h1 className="h1 mb-6">
              Hello I&apos;m <br />{" "}
              <span className="text-accent ">Va Manet</span>
            </h1>
            <p className="max-w-[500] mb-9 text-white/80">
              I’m a motivated IT professional with a solid foundation in
              software development. Passionate about building efficient and
              user-friendly web applications, I am eager to contribute my
              technical expertise and problem-solving skills as a Web Software
              Developer at.
              {/* I am committed to continuous learning, adapting to new technologies, 
              and delivering high-quality solutions that create real impact. */}
            </p>
            {/* Button socail */}
            <div className="flex flex-col xl:flex-row gap-8 items-center">
              <Button
                variant="outline"
                size="lg"
                className="uppercase flex items-center gap-2"
              >
                <span className="text-xl">Download CV</span>
                <FiDownload />
              </Button>
              <div className="mb-8 xl:mb-0">
                <Social containerStyles="flex gap-6" iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-basse hover:bg-accent hover:text-primary hover:transition-all duration-500" />
              </div>
            </div>
          </div>
          <div className="">
            <Photo/>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
