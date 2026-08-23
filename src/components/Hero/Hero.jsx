import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from "../../assets/profile.jpg";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

function Hero() {
  return (
    <motion.section
      id="home"
      className="min-h-screen bg-gradient-to-br from-white via-slate-100 to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 text-slate-900 dark:text-white flex items-center transition-colors duration-500"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-8 py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div>
          <p className="text-blue-500 dark:text-blue-400 text-xl font-semibold mb-3">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Chandan Kumar
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-700 dark:text-gray-300 mt-4 font-semibold min-h-[50px]">
  <TypeAnimation
    sequence={[
      "Software Engineer",
      2000,
      "Backend Developer",
      2000,
      "Full Stack Developer",
      2000,
      "Problem Solver",
      2000,
      "Open Source Learner",
      2000,
    ]}
    wrapper="span"
    speed={50}
    repeat={Infinity}
    cursor={true}
  />
</h2>

          <p className="text-slate-600 dark:text-gray-400 mt-6 leading-8">
            Computer Science Engineering student passionate about building
            scalable web applications and solving real-world problems using
            modern technologies.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="#contact"
              className="border border-blue-500 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-8 text-3xl">
            <a
              href="https://github.com/ChandanKumar37"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/chandankumar2910/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Chandan Kumar"
            className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
          />
        </div>
      </div>
    </motion.section>
  );
}

export default Hero;