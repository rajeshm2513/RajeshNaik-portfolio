import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Hero() {
  const resumeUrl = "/Mudavath%20Rajesh%20Naik.pdf";

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-100 glass-section"
    >
      {/* Background Blur */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-300 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 min-h-screen grid lg:grid-cols-2 items-center gap-16">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-blue-600 font-semibold text-lg">
            👋 Hello, I'm
          </span>

          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mt-4 leading-tight">
            Mudavath
            <br />
            Rajesh Naik
          </h1>

          <div className="text-2xl lg:text-3xl font-semibold text-blue-600 h-14 mt-6">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Java Developer",
                2000,
                "React Developer",
                2000,
                "Spring Boot Developer",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="mt-8 text-lg text-slate-600 leading-8 max-w-xl">
            Passionate Full Stack Developer with experience in Java,
            Spring Boot, React, JavaScript, SQL, and enterprise web
            applications. I enjoy building clean, responsive, and
            scalable software solutions.
          </p>

          <div className="flex gap-5 mt-10 flex-wrap">
            <a
              href="#projects"
              className="glossy-button px-8 py-4 rounded-xl font-semibold"
            >
              View My Work
            </a>

            <a
              href={resumeUrl}
              download="Mudavath Rajesh Naik.pdf"
              className="glossy-button px-8 py-4 rounded-xl font-semibold"
            >
              Download Resume
            </a>
          </div>

          <div className="flex gap-6 mt-10 text-3xl text-slate-700">
            <a
              href="https://github.com/rajeshm2513"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/rajesh-naik-25n2003/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:mudavathrajeshnaik8@gmail.com"
              className="hover:text-blue-600 transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-blue-500 opacity-20 blur-3xl"></div>

            <img
              src="/profile.png"
              alt="Rajesh Naik"
              className="relative w-[380px] lg:w-[450px] rounded-3xl shadow-2xl border-4 border-white hover:scale-105 transition duration-500"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;