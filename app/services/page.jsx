"use client"

import { motion } from "framer-motion"
import { PiggyBank, Landmark, BadgeDollarSign, Briefcase } from "lucide-react"

const services = [
  {
    title: "Savings Accounts",
    description:
      "Secure and flexible savings plans with competitive interest rates to grow your wealth steadily.",
    icon: PiggyBank,
  },
  {
    title: "Personal & Business Loans",
    description:
      "Affordable loan options tailored for personal needs and business expansion.",
    icon: Landmark,
  },
  {
    title: "Fixed Deposits",
    description:
      "High-return fixed deposit schemes ensuring safe and guaranteed growth.",
    icon: BadgeDollarSign,
  },
  {
    title: "Financial Advisory",
    description:
      "Expert guidance to help you make informed financial decisions.",
    icon: Briefcase,
  },
]

export default function Services() {
  return (
    <section className="relative bg-[#F8FAFC] py-20 px-6">
      
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-[#0F172A]">
          Our Professional Services
        </h2>
        <p className="mt-4 text-gray-600">
          Empowering our members with reliable financial solutions built on
          trust and transparency.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-7xl mx-auto">
        {services.map((service, index) => {
          const Icon = service.icon

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-500 group border-t-4 border-[#10B981]"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#E0F2FE] text-[#1E3A8A] mb-6 group-hover:bg-[#1E3A8A] group-hover:text-white transition duration-500">
                <Icon size={28} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-[#0F172A]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

