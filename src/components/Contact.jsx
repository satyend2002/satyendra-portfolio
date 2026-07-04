import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { portfolioData } from "../data/portfolioData";
import {
    FaEnvelope,
    FaLinkedin,
    FaGithub,
    FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_vztkc28",
                "template_o1cndz4",
                form.current,
                "cGlXWIIjwTnJgKvrM"
            )
            .then(() => {
                alert("Message sent successfully!");
                form.current.reset();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed to send message.");
            });
    };

    return (
        <section id="contact" className="bg-[#0B1120] text-white py-24">
            <div className="container mx-auto px-6">

                <h2 className="text-5xl font-bold text-center">
                    Contact <span className="text-cyan-400">Me</span>
                </h2>

                <p className="text-center text-gray-400 mt-6">
                    Let's connect and build something amazing together.
                </p>

                <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-2 gap-10">

                    {/* Left Card */}
                    <div className="bg-[#1B2438] rounded-2xl p-8">

                        <div className="flex items-center gap-4 mb-6">
                            <FaEnvelope className="text-cyan-400 text-2xl" />
                            <span>{portfolioData.personal.email}</span>
                        </div>

                        <div className="flex items-center gap-4 mb-6">
                            <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                            <span>{portfolioData.personal.contactLocation}</span>
                        </div>

                        <div className="flex gap-6 mt-8 text-3xl">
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
                        </div>

                        {/* Divider */}
                        <div className="mt-8 border-t border-slate-700 pt-8">

                            <h3 className="text-2xl font-semibold text-cyan-400">
                                Let's Connect
                            </h3>

                            <p className="text-gray-400 mt-4 leading-7">
                                Open to Python Backend Developer opportunities.
                            </p>

                            <div className="mt-6 space-y-3">

                                <div className="flex items-center gap-2">
                                    <span className="text-green-400">✔</span>
                                    <span>Full-Time</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-green-400">✔</span>
                                    <span>Freelance</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-green-400">✔</span>
                                    <span>Remote</span>
                                </div>

                            </div>

                            <a
                                href={portfolioData.personal.resume}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-block mt-8 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg transition"
                            >
                                Download Resume
                            </a>

                        </div>

                    </div>

                    {/* Right Card */}
                    <div className="bg-[#1B2438] rounded-2xl p-8">

                        <form ref={form} onSubmit={sendEmail} className="space-y-5">

                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                className="w-full p-4 rounded-lg bg-[#101827]"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                className="w-full p-4 rounded-lg bg-[#101827]"
                            />

                            <input
                                type="text"
                                name="title"
                                placeholder="Subject"
                                required
                                className="w-full p-4 rounded-lg bg-[#101827]"
                            />

                            <textarea
                                rows="5"
                                name="message"
                                placeholder="Message"
                                required
                                className="w-full p-4 rounded-lg bg-[#101827]"
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-lg transition"
                            >
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Contact;