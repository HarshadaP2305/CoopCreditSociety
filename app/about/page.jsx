"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Target, Users } from "lucide-react"

export default function About() {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900">
            About Our Society
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            Established in 1995, our Cooperative Credit Society has been
            committed to financial growth, transparency, and member welfare.
            We empower our members with secure savings and affordable loan solutions.
          </p>
        </motion.div>

        {/* Mission Vision Values Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Mission Card */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-lg rounded-2xl p-8 text-center border-t-4 border-emerald-600"
          >
            <Target className="mx-auto text-emerald-600" size={40} />
            <h3 className="mt-4 text-xl font-semibold text-blue-900">
              Our Mission
            </h3>
            <p className="mt-3 text-gray-600">
              To provide reliable and transparent financial services that
              uplift every member of our society.
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-lg rounded-2xl p-8 text-center border-t-4 border-blue-900"
          >
            <ShieldCheck className="mx-auto text-blue-900" size={40} />
            <h3 className="mt-4 text-xl font-semibold text-blue-900">
              Our Vision
            </h3>
            <p className="mt-3 text-gray-600">
              To become the most trusted cooperative financial institution
              in the region.
            </p>
          </motion.div>

          {/* Values Card */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-lg rounded-2xl p-8 text-center border-t-4 border-emerald-600"
          >
            <Users className="mx-auto text-emerald-600" size={40} />
            <h3 className="mt-4 text-xl font-semibold text-blue-900">
              Our Values
            </h3>
            <p className="mt-3 text-gray-600">
              Integrity, Member Welfare, Financial Inclusion, and Long-term
              Sustainability.
            </p>
          </motion.div>

        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-4 gap-8 mt-20 text-center"
        >
          <div>
            <h4 className="text-3xl font-bold text-emerald-600">25+</h4>
            <p className="text-gray-600 mt-2">Years of Trust</p>
          </div>

          <div>
            <h4 className="text-3xl font-bold text-emerald-600">10K+</h4>
            <p className="text-gray-600 mt-2">Active Members</p>
          </div>

          <div>
            <h4 className="text-3xl font-bold text-emerald-600">₹50Cr+</h4>
            <p className="text-gray-600 mt-2">Loans Distributed</p>
          </div>

          <div>
            <h4 className="text-3xl font-bold text-emerald-600">99%</h4>
            <p className="text-gray-600 mt-2">Member Satisfaction</p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
