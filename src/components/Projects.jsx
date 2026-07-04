// import { portfolioData } from "../data/portfolioData";
// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// const Projects = () => {
//     return (
//         <section
//             id="projects"
//             className="bg-[#0B1120] text-white py-24"
//         >
//             <div className="container mx-auto px-6">

//                 <h2 className="text-5xl font-bold text-center">
//                     My <span className="text-cyan-400">Projects</span>
//                 </h2>

//                 <p className="text-center text-gray-400 mt-6 max-w-2xl mx-auto">
//                     Here are some of my featured backend development projects
//                     demonstrating REST APIs, authentication, database management,
//                     and Python application development.
//                 </p>

//                 <div className="grid md:grid-cols-2 gap-10 mt-16">

//                     {portfolioData.projects.map((project, index) => (

//                         <div
//                             key={index}
//                             className="bg-[#1B2438] rounded-2xl p-8 shadow-lg hover:-translate-y-3 hover:shadow-cyan-500/30 transition-all duration-300"
//                         >

//                             <h3 className="text-2xl font-bold text-cyan-400">
//                                 {project.title}
//                             </h3>

//                             <p className="text-gray-300 mt-5 leading-7">
//                                 {project.description}
//                             </p>

//                             <div className="flex flex-wrap gap-3 mt-6">

//                                 {project.tech.map((item, i) => (

//                                     <span
//                                         key={i}
//                                         className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
//                                     >
//                                         {item}
//                                     </span>

//                                 ))}

//                             </div>

//                             <div className="flex gap-5 mt-8">

//                                 <a
//                                     href={project.github}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 px-5 py-3 rounded-lg font-semibold transition"
//                                 >
//                                     <FaGithub />
//                                     GitHub
//                                 </a>

//                                 <a
//                                     href={project.demo}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     className="flex items-center gap-2 border border-cyan-400 hover:bg-cyan-400 hover:text-black px-5 py-3 rounded-lg font-semibold transition"
//                                 >
//                                     <FaExternalLinkAlt />
//                                     Live Demo
//                                 </a>

//                             </div>

//                         </div>

//                     ))}

//                 </div>

//             </div>
//         </section>
//     );
// };

// export default Projects;

import { portfolioData } from "../data/portfolioData";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
    return (
        <section
            id="projects"
            className="bg-[#070B1F] text-white py-24"
        >
            <div className="container mx-auto px-6">

                <h2 className="text-5xl font-bold text-center">
                    My <span className="text-cyan-400">Projects</span>
                </h2>

                <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto">
                    These are some of my featured backend projects built using Python,
                    Flask, Django, SQLAlchemy, MySQL and REST APIs.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-16">

                    {portfolioData.projects.map((project, index) => (

                        <div
                            key={index}
                            className="bg-[#1B2438] rounded-2xl p-8 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300"
                        >

                            <h3 className="text-2xl font-bold text-cyan-400">
                                {project.title}
                            </h3>

                            <p className="text-gray-300 mt-5 leading-7">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-3 mt-6">

                                {project.tech.map((tech, i) => (

                                    <span
                                        key={i}
                                        className="bg-cyan-500/20 text-cyan-300 px-3 py-2 rounded-full text-sm"
                                    >
                                        {tech}
                                    </span>

                                ))}

                            </div>

                            <div className="flex gap-5 mt-8">

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-5 py-3 rounded-lg transition"
                                >
                                    <FaGithub />
                                    GitHub
                                </a>

                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 border border-cyan-400 hover:bg-cyan-400 hover:text-black px-5 py-3 rounded-lg transition"
                                >
                                    <FaExternalLinkAlt />
                                    Live Demo
                                </a>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </section>
    );
};

export default Projects;