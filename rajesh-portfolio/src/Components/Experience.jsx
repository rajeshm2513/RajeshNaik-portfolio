import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

function Experience() {
  return (
    <section id="experience" className="py-24 glass-section">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-slate-900">
            Experience
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            My professional journey as a Full Stack Developer.
          </p>
        </motion.div>

        <div className="relative border-l-4 border-blue-600 ml-6">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 ml-10"
          >

            <div className="absolute -left-6 bg-blue-600 text-white p-3 rounded-full">
              <FaBriefcase />
            </div>

            <div className="rounded-2xl p-8 glass-card">

              <span className="text-blue-600 font-semibold">
                April 2026 - Present
              </span>

              <h3 className="text-2xl font-bold mt-2">
                Full Stack Developer
              </h3>

              <h4 className="text-lg text-gray-500 mb-6">
                Vinlee UAV Technologies Pvt. Ltd.
              </h4>

              <ul className="space-y-3 text-gray-700 leading-7 list-disc ml-5">
                <li>Develop responsive web applications using React.</li>
                <li>Build backend services with Java and Spring Boot.</li>
                <li>Design and integrate REST APIs.</li>
                <li>Manage SQL and Oracle databases.</li>
                <li>Develop internal tools for UAV operations.</li>
                <li>Collaborate with hardware and software teams.</li>
                <li>Test, debug, and optimize applications.</li>
              </ul>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Experience;