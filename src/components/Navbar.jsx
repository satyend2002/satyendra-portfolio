import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-cyan-400 cursor-pointer">
          Satyendra.
        </h1>

        <ul className="flex gap-8 font-medium">

          <li>
            <Link
              to="home"
              smooth={true}
              duration={500}
              offset={-80}
              spy={true}
              className="cursor-pointer hover:text-cyan-400"
              activeClass="text-cyan-400"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-80}
              spy={true}
              className="cursor-pointer hover:text-cyan-400"
              activeClass="text-cyan-400"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="skills"
              smooth={true}
              duration={500}
              offset={-80}
              spy={true}
              className="cursor-pointer hover:text-cyan-400"
              activeClass="text-cyan-400"
            >
              Skills
            </Link>
          </li>

          <li>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-80}
              spy={true}
              className="cursor-pointer hover:text-cyan-400"
              activeClass="text-cyan-400"
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              spy={true}
              className="cursor-pointer hover:text-cyan-400"
              activeClass="text-cyan-400"
            >
              Contact
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;