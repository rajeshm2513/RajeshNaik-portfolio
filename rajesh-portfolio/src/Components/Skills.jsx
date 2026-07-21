import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

const skills = [
  { icon: <FaJava />, name: "Java", color: "text-red-500" },
  { icon: <FaReact />, name: "React", color: "text-cyan-500" },
  { icon: <FaJsSquare />, name: "JavaScript", color: "text-yellow-500" },
  { icon: <FaHtml5 />, name: "HTML5", color: "text-orange-500" },
  { icon: <FaCss3Alt />, name: "CSS3", color: "text-blue-500" },
  { icon: <FaDatabase />, name: "SQL", color: "text-green-600" },
  { icon: <FaGitAlt />, name: "Git", color: "text-orange-600" },
  { icon: <FaGithub />, name: "GitHub", color: "text-black" },
];

function Skills() {
  return (
    <section id="skills" className="py-24 glass-section">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900">
            Technical Skills
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Technologies I use to build modern web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.08,
                y: -10,
              }}
              className="rounded-3xl p-8 text-center glass-card hover:shadow-2xl transition"
            >
              <div className={`text-6xl mb-5 ${skill.color}`}>
                {skill.icon}
              </div>

              <h3 className="font-semibold text-xl">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;