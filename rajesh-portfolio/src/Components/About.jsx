import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaDatabase,
  FaCode,
} from "react-icons/fa";

const cards = [
  {
    icon: <FaJava size={35} className="text-blue-600" />,
    title: "Java Development",
    desc: "Building scalable backend applications using Java and Spring Boot.",
  },
  {
    icon: <FaReact size={35} className="text-cyan-500" />,
    title: "React Development",
    desc: "Creating modern, responsive, and interactive web applications.",
  },
  {
    icon: <FaDatabase size={35} className="text-green-600" />,
    title: "Database",
    desc: "MySQL, SQL, Oracle, and efficient database design.",
  },
  {
    icon: <FaCode size={35} className="text-purple-600" />,
    title: "Full Stack",
    desc: "Frontend + Backend + APIs + Deployment.",
  },
];

function About() {
  return (
    <section id="about" className="py-24 glass-section">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.6}}
          viewport={{once:true}}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-slate-900">
            About Me
          </h2>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto text-lg leading-8">
            I'm a passionate Full Stack Developer with experience in Java,
            Spring Boot, React, JavaScript, SQL, and modern web technologies.
            Currently working at Vinlee UAV Technologies, I build enterprise web
            applications and UAV software solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="rounded-2xl p-8 glass-card"
            >
              {card.icon}

              <h3 className="text-xl font-semibold mt-6">
                {card.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;