import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

const recipientEmail = "mudavathrajeshnaik8@gmail.com";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className="py-24 glass-section">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900">
            Get In Touch
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Have a project or job opportunity? Let's connect!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-blue-600 text-2xl" />
              <span>{recipientEmail}</span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-blue-600 text-2xl" />
              <span>+91 7993647922</span>
            </div>

            <div className="flex gap-5 mt-8">

              <a
                href="https://github.com/rajeshm2513"
                target="_blank"
                rel="noreferrer"
                className="text-4xl hover:text-blue-600"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/rajesh-naik-25n2003/"
                target="_blank"
                rel="noreferrer"
                className="text-4xl hover:text-blue-600"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* Contact Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full rounded-xl p-4 glossy-input border-transparent focus:border-blue-300 focus:outline-none"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full rounded-xl p-4 glossy-input border-transparent focus:border-blue-300 focus:outline-none"
              required
            />

            <textarea
              rows="6"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full rounded-xl p-4 glossy-input border-transparent focus:border-blue-300 focus:outline-none"
              required
            ></textarea>

            <button
              type="submit"
              className="glossy-button px-8 py-4 rounded-xl"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;