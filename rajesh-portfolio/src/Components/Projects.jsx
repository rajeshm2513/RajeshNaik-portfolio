import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Vinlee Mix-Met",
    image: "/projects/vinlee mix met.jpeg",
    description:
      "A smart resin and paint mixing calculator developed for UAV manufacturing. It automatically calculates resin-to-hardener ratios, material quantities, and mixing proportions, improving production accuracy and efficiency.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Design",
    ],
    github: "https://github.com/rajeshm2513/Vinlee-Mix-Met",
    demo: "https://share.google/Ns9fadkIM6IJCTsgf",
  },

  {
    title: "Employee Management System",
    image: "/projects/employee-management.svg",
    description:
      "A Full Stack Employee Management System with authentication and CRUD functionality. Built using Java and Oracle database to manage employee records efficiently.",
    technologies: [
      "Java",
      "Servlet",
      "JSP",
      "Oracle",
      "HTML",
      "CSS",
    ],
    github: "https://github.com/rajeshm2513/employee-management-system",
    demo: "#",
  },

  {
    title: "Chronic Disease Prediction",
    image: "/projects/disease.png",
    description:
      "Machine learning application that predicts chronic diseases using patient health data to assist with early diagnosis and decision-making.",
    technologies: [
      "Python",
      "Machine Learning",
      "Flask",
      "Scikit-learn",
    ],
    github: "https://github.com/rajeshm2513/chronic-disease-prediction-ml",
    demo: "#",
  },

  {
    title: "Vadaisa – Full-Stack Organic E-Commerce Platform",
    image: "/projects/vedaisa.png",
    description:
      "Vadaisa is a complete end-to-end organic e-commerce web application developed using Java-based web technologies. It provides a seamless online shopping experience for customers along with a powerful admin panel for managing products, stores, and categories. The platform includes everything from landing page to checkout, integrating both client-side and server-side technologies to deliver a production-style e-commerce system.",
    technologies: [
      "Java",
      "Spring Boot",
      "JSP",
      "Servlet",
      "HTML",
      "CSS",
      "MySQL",
    ],
    github: "https://github.com/rajeshm2513/Vadaisa-organic-store",
    demo: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 glass-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900">
            Featured Projects
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            A selection of projects I've built using modern technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="rounded-3xl overflow-hidden glass-card hover:shadow-2xl transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-800"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-600 text-blue-600 px-5 py-3 rounded-xl hover:bg-blue-600 hover:text-white"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;