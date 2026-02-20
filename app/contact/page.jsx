"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section className="relative bg-linear-to-br from-[#0B1120] via-[#0F1B3D] to-[#0B1120] py-24 px-6 text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#10B981]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1E3A8A]/20 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Contact Our Support Team
          </h2>

          <p className="mt-6 text-gray-300 text-lg leading-relaxed">
            We are committed to providing secure and transparent financial
            services. Reach out to us for any inquiries or assistance.
          </p>

          <div className="mt-8 space-y-4 text-gray-300">
            <div className="flex items-center gap-3">
              <Mail className="text-[#10B981]" />
              support@creditsociety.com
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-[#10B981]" />
              +91 98765 43210
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-[#10B981]" />
              Mumbai, Maharashtra, India
            </div>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl p-10 rounded-2xl border border-white/10 shadow-2xl"
        >
          <form className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/20 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/40 outline-none transition"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/20 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/40 outline-none transition"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/20 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/40 outline-none transition"
            />

            <button
              type="submit"
              className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-semibold py-3 rounded-lg transition duration-300 shadow-lg hover:shadow-[#10B981]/40"
            >
              Send Message
            </button>

          </form>
        </motion.div>

      </div>
    </section>
  )
}
