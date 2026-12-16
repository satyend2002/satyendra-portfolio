import { portfolioData } from "../data/portfolioData";
import {
    FaUser,
    FaCode,
    FaRocket,
    FaShieldAlt,
    FaBookOpen,
    FaUserCircle,
    FaBriefcase,
    FaMapMarkerAlt,
    FaEnvelope,
    FaCalendarCheck,
} from "react-icons/fa";
const About = () => {
    return (
        <section id="about" className="bg-[#131C35] py-28">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-6xl font-extrabold text-center">
                    About <span className="text-cyan-400">Me</span>
                </h2>

                <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

                <p className="text-center text-gray-400 mt-5 max-w-3xl mx-auto text-lg leading-8">
                    I am a Python Backend Developer with over a year of experience building secure,
                    scalable REST APIs with FastAPI, Flask, and Django REST Framework. I enjoy solving
                    real-world problems, from role-based access control and concurrency-safe checkout
                    flows to AI chatbots powered by RAG and multi-agent workflows.
                </p>

                <div className="grid md:grid-cols-2 gap-10 mt-20 items-stretch">

                    {/* LEFT CARD */}

                    <div className="bg-slate-800 rounded-2xl p-8 shadow-lg flex flex-col justify-between">

                        <div>

                            <div className="flex items-center gap-5">

                                <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center">
                                    <FaUser className="text-cyan-400 text-3xl" />
                                </div>

                                <div>

                                    <h3 className="text-4xl font-bold text-cyan-400">
                                        Who I Am
                                    </h3>

                                    <div className="w-20 h-1 bg-cyan-400 rounded mt-3"></div>

                                </div>

                            </div>

                            <p className="mt-8 text-gray-300 leading-9 text-lg">

                                I am a
                                <span className="text-cyan-400 font-semibold">
                                    {" "}Python Backend Developer{" "}
                                </span>
                            
                                with over a year of experience building secure, scalable REST APIs
                                with FastAPI, Flask, and Django REST Framework. I enjoy solving
                                real-world problems, from role-based access control and
                                concurrency-safe checkout flows to AI chatbots powered by RAG and
                                multi-agent workflows.
                            
                            </p>
                            <div className="grid grid-cols-2 gap-5 mt-10">

                                <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">

                                    <FaCode className="text-cyan-400 text-3xl mb-4" />

                                    <h4 className="font-bold text-xl">
                                        Clean Code
                                    </h4>

                                    <p className="text-gray-400 mt-2">
                                        I write clean, maintainable and well-structured code.
                                    </p>

                                </div>

                                <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">

                                    <FaRocket className="text-cyan-400 text-3xl mb-4" />

                                    <h4 className="font-bold text-xl">
                                        Performance
                                    </h4>

                                    <p className="text-gray-400 mt-2">
                                        Fast, efficient and scalable backend applications.
                                    </p>

                                </div>

                                <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">

                                    <FaShieldAlt className="text-cyan-400 text-3xl mb-4" />

                                    <h4 className="font-bold text-xl">
                                        Security First
                                    </h4>

                                    <p className="text-gray-400 mt-2">
                                        Secure APIs following industry best practices.
                                    </p>

                                </div>

                                <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">

                                    <FaBookOpen className="text-cyan-400 text-3xl mb-4" />

                                    <h4 className="font-bold text-xl">
                                        Always Learning
                                    </h4>

                                    <p className="text-gray-400 mt-2">
                                        Continuously improving skills and learning new technologies.
                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="mt-10 border-t border-slate-700 pt-8 text-center">

                            <h3 className="text-3xl font-semibold text-cyan-400 italic">
                                ❝ Code. Learn. Build. Repeat. ❞
                            </h3>

                        </div>

                    </div>

                    {/* RIGHT CARD */}

                    <div className="bg-slate-800 rounded-2xl p-8 shadow-lg flex flex-col justify-between">

                        <div>

                            <h3 className="text-4xl font-bold text-cyan-400">
                                Quick Information
                            </h3>

                            <div className="w-20 h-1 bg-cyan-400 rounded mt-3 mb-10"></div>

                            <div className="space-y-7">

                                <div className="flex justify-between items-center border-b border-slate-700 pb-4">

                                    <div className="flex items-center gap-3">
                                        <FaUserCircle className="text-cyan-400" />
                                        <span className="text-gray-400">Name</span>
                                    </div>

                                    <span>{portfolioData.personal.name}</span>

                                </div>

                                <div className="flex justify-between items-center border-b border-slate-700 pb-4">

                                    <div className="flex items-center gap-3">
                                        <FaBriefcase className="text-cyan-400" />
                                        <span className="text-gray-400">Role</span>
                                    </div>

                                    <span>{portfolioData.personal.role}</span>

                                </div>

                                <div className="flex justify-between items-center border-b border-slate-700 pb-4">

                                    <div className="flex items-center gap-3">
                                        <FaMapMarkerAlt className="text-cyan-400" />
                                        <span className="text-gray-400">Location</span>
                                    </div>

                                    <span>{portfolioData.personal.location}</span>

                                </div>

                                <div className="flex justify-between items-center border-b border-slate-700 pb-4">

                                    <div className="flex items-center gap-3">
                                        <FaEnvelope className="text-cyan-400" />
                                        <span className="text-gray-400">Email</span>
                                    </div>

                                    <span>{portfolioData.personal.email}</span>

                                </div>

                                <div className="flex justify-between items-center">

                                    <div className="flex items-center gap-3">
                                        <FaCalendarCheck className="text-cyan-400" />
                                        <span className="text-gray-400">Availability</span>
                                    </div>

                                    <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm font-semibold">
                                        Open to Work
                                    </span>

                                </div>

                            </div>

                        </div>

                        <div className="mt-10 bg-slate-900 border border-slate-700 rounded-xl p-6">

                            <p className="text-gray-300 leading-8 text-lg">
                                🚀 Passionate about backend development and building secure, scalable,
                                high-performance applications using Python, FastAPI, Flask, Django and REST APIs, 
                                with a growing focus on AI-powered systems using LangChain and RAG.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
};

export default About;
