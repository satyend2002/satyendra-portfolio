import { portfolioData } from "../data/portfolioData";

const Skills = () => {
    return (
        <section
            id="skills"
            className="bg-[#070B1F] text-white py-24"
        >
            <div className="container mx-auto px-6">

                <h2 className="text-5xl font-bold text-center">
                    My <span className="text-cyan-400">Skills</span>
                </h2>

                <p className="text-gray-400 text-center mt-6 max-w-2xl mx-auto">
                    Technologies I use to build scalable backend applications and modern web solutions.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-16">

                    {portfolioData.skills.map((skill, index) => (

                        <div
                            key={index}
                            className="bg-[#1B2438] rounded-xl p-6 shadow-lg hover:shadow-cyan-500/20 transition duration-300"
                        >

                            <div className="flex justify-between mb-3">

                                <h3 className="font-semibold text-lg">
                                    {skill.name}
                                </h3>

                                <span className="text-cyan-400 font-bold">
                                    {skill.level}%
                                </span>

                            </div>

                            <div className="w-full h-3 bg-gray-700 rounded-full">

                                <div
                                    className="bg-cyan-400 h-3 rounded-full transition-all duration-1000"
                                    style={{ width: `${skill.level}%` }}
                                ></div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </section>
    );
};

export default Skills;