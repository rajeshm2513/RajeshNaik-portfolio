import { motion } from "framer-motion";
import {
  FaAws,
  FaShieldAlt,
  FaCloud,
  FaGraduationCap,
  FaEye,
  FaDownload,
} from "react-icons/fa";

const certificates = [
  {
    title: "AWS Cloud Foundations",
    issuer: "Amazon Web Services",
    icon: <FaAws className="text-6xl text-orange-500" />,
    pdf: "/AWS Certificate.pdf",
  },
  {
    title: "CyberArk Certified",
    issuer: "CyberArk",
    icon: <FaShieldAlt className="text-6xl text-sky-500" />,
    pdf: "/366_3_354415_1780827682_Proof of Completion.pdf",
  },
  {
    title: "Google Cybersecurity",
    issuer: "Google Professional Certificate",
    icon: <FaCloud className="text-6xl text-green-500" />,
    pdf: "/Lucky Final cybersecurity course.pdf",
  },
  {
    title: "Datavalley Internship",
    issuer: "DevOps & Cloud Implementation",
    icon: <FaGraduationCap className="text-6xl text-violet-500" />,
    pdf: "/Mudavath Rajesh Naik-DV-6c1cdcf1.pdf",
  },
];

function Certificates() {
  return (
    <section
      id="certificates"
      className="py-24 bg-gradient-to-b from-white to-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900">
            Certifications
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Professional certifications and technical achievements.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {certificates.map((cert, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 text-center hover:shadow-2xl transition-all duration-300"
            >

              {/* Icon */}
              <div className="flex justify-center mb-6">
                {cert.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {cert.title}
              </h3>

              {/* Issuer */}
              <p className="text-gray-500 mb-8">
                {cert.issuer}
              </p>

              {/* Buttons */}
              <div className="flex justify-center gap-3">

                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  <FaEye />
                  View
                </a>

                <a
                  href={cert.pdf}
                  download
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                >
                  <FaDownload />
                  Download
                </a>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Certificates;