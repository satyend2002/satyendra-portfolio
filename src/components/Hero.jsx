import { portfolioData } from "../data/portfolioData";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaEnvelope,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#070B1F] text-white flex items-center"
    >
      <div className="container mx-auto px-6 py-20 grid grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-cyan-400 text-2xl font-medium">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold mt-3 leading-tight">
            {portfolioData.personal.name}
          </h1>

          <TypeAnimation
            sequence={[
              "Python Backend Developer",
              2000,
              "Flask Developer",
              2000,
              "Django Developer",
              2000,
              "FatAPI Developer",
              2000,
              "REST API Developer",
              2000,
            ]}
            wrapper="div"
            speed={50}
            repeat={Infinity}
            className="text-3xl md:text-4xl text-cyan-400 mt-6 font-semibold"
          />

          <p className="text-gray-300 text-lg leading-8 mt-8 max-w-xl">
            {portfolioData.personal.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">
            <a
            href="/resume.pdf"
            download="Satyendra_Dwivedi_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 px-7 py-4 rounded-lg font-semibold transition duration-300"
          >
            <FaDownload />
            Download Resume
          </a>

            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="flex items-center gap-3 border border-cyan-400 hover:bg-cyan-400 hover:text-black px-7 py-4 rounded-lg font-semibold transition duration-300 cursor-pointer"
            >
              <FaEnvelope />
              Hire Me
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-10 text-3xl">
            <a
              href={portfolioData.social.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href={portfolioData.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="hover:text-cyan-400 cursor-pointer"
            >
              <FaEnvelope />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-14">
            <div>
              <h2 className="text-4xl font-bold text-cyan-400">
                {portfolioData.stats.projects}
              </h2>
              <p className="text-gray-400 mt-2">Projects</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-cyan-400">
                {portfolioData.stats.experience}
              </h2>
              <p className="text-gray-400 mt-2">Years Experience</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-cyan-400">
                {portfolioData.stats.problems}
              </h2>
              <p className="text-gray-400 mt-2">Problems Solved</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center md:justify-end">
          <img
            src={portfolioData.personal.profileImage}
            alt={portfolioData.personal.name}

            className="w-72 md:w-80 lg:w-96 aspect-square object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_60px_rgba(34,211,238,0.45)] hover:scale-110 hover:shadow-[0_0_80px_rgba(34,211,238,0.7)] transition-all duration-500" />
        </div>

      </div>
    </section>
  );
};

export default Hero;
