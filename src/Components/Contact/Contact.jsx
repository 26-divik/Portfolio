import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { FaDiscord, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";


export default function Contact({ isDarkMode = true }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      // Using Web3Forms API (free service for form submissions)
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "5b05adc7-8cf2-4a58-9c77-e811a33836ac", // Replace with your actual key
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "An error occurred. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const cardBg       = isDarkMode ? "bg-white/[0.08] backdrop-blur-md" : "bg-black/[0.05] backdrop-blur-md";
  const textPrimary  = isDarkMode ? "text-[#f7fee7]"           : "text-[#1c1917]";
  const textSecondary = isDarkMode ? "text-[#f7fee7]/60"        : "text-[#1c1917]/60";
  const bgInput      = isDarkMode ? "bg-white/[0.08] backdrop-blur-md" : "bg-black/[0.05] backdrop-blur-md";
  const borderColor  = isDarkMode ? "border-white/[0.15]"      : "border-black/10";
  const focusBorder  = isDarkMode ? "focus:border-white/40"    : "focus:border-black/25";
  const iconBg       = isDarkMode ? "bg-white/[0.08] backdrop-blur-md" : "bg-black/[0.05] backdrop-blur-md";
  const buttonBg     = isDarkMode ? "bg-white/[0.08] backdrop-blur-md hover:bg-white/[0.15]" : "bg-black/[0.05] backdrop-blur-md hover:bg-black/10";
  const buttonText   = isDarkMode ? "text-[#f7fee7]"           : "text-[#1c1917]";
  const contactIconClass = `w-6 h-6 ${textPrimary}`;
  const placeholderClass = isDarkMode ? "placeholder:text-[#f7fee7]/60" : "placeholder:text-[#1c1917]/60";

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "divikgoel75@gmail.com",
      link: "mailto:divikgoel75@gmail.com",
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/divik26",
      link: "https://linkedin.com/in/divik26",
    },
    {
      icon: FaGithub,
      label: "Github",
      value: "github.com/26-divik",
      link: "https://github.com/26-divik",
    },
    {
      icon: FaDiscord,
      label: "Discord",
      value: "Divik_26",
      link: "#",
    },
  ];

  return (
    <section className="w-full py-20 px-4" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className={`text-4xl sm:text-5xl font-bold ${textPrimary} font-primaryFont mb-4`}>
                Get in Touch
              </h2>
              <p className={`${textSecondary} text-base sm:text-lg leading-relaxed max-w-lg`}>
                I'm always open to discussing new projects, creative ideas, or opportunities. 
                Feel free to reach out, and I'll get back to you as soon as possible.
              </p>
            </div>

            {/* Contact Links */}
            <div className="space-y-6">
              {contactInfo.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.link}
                  target={contact.link.startsWith("http") ? "_blank" : "_self"}
                  rel={contact.link.startsWith("http") ? "noopener noreferrer" : ""}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 8 }}
                  className="flex items-start gap-4 group"
                >
                  <div className={`${iconBg} border ${borderColor} p-4 rounded-full flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                    <contact.icon className={contactIconClass} />
                  </div>
                  <div>
                    <h3 className={`font-semibold text-lg ${textPrimary}`}>
                      {contact.label}
                    </h3>
                    <p className={`${textSecondary} break-all`}>
                      {contact.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label htmlFor="name" className={`block text-sm font-medium ${textPrimary} mb-2`}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className={`w-full px-4 py-3 rounded-xl ${bgInput} ${borderColor} border-2 ${focusBorder} ${textPrimary} ${placeholderClass} outline-none transition-all duration-300`}
                />
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className={`block text-sm font-medium ${textPrimary} mb-2`}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Your Email"
                  className={`w-full px-4 py-3 rounded-xl ${bgInput} ${borderColor} border-2 ${focusBorder} ${textPrimary} ${placeholderClass} outline-none transition-all duration-300`}
                />
              </div>

              {/* Subject Input */}
              <div>
                <label htmlFor="subject" className={`block text-sm font-medium ${textPrimary} mb-2`}>
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Subject"
                  className={`w-full px-4 py-3 rounded-xl ${bgInput} ${borderColor} border-2 ${focusBorder} ${textPrimary} ${placeholderClass} outline-none transition-all duration-300`}
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="message" className={`block text-sm font-medium ${textPrimary} mb-2`}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Your Message"
                  className={`w-full px-4 py-3 rounded-xl ${bgInput} ${borderColor} border-2 ${focusBorder} ${textPrimary} ${placeholderClass} outline-none transition-all duration-300 resize-none`}
                ></textarea>
              </div>

              {/* Status Message */}
              {status.message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl ${
                    status.type === "success"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-red-500/20 text-red-400 border border-red-500/30"
                  }`}
                >
                  {status.message}
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full ${buttonBg} ${buttonText} font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
