"use client"

import { motion } from "framer-motion"
import CountUp from "react-countup"
import { Users, TrendingUp, Award, ShieldCheck } from "lucide-react"

export default function Members() {
  const stats = [
    {
      title: "Active Members",
      value: 10000,
      suffix: "+",
      icon: Users,
    },
    {
      title: "Loans Disbursed",
      value: 250,
      suffix: "Cr+",
      icon: TrendingUp,
    },
    {
      title: "Years of Trust",
      value: 30,
      suffix: "+",
      icon: Award,
    },
    {
      title: "Secure Transactions",
      value: 100,
      suffix: "%",
      icon: ShieldCheck,
    },
  ]

  return (
   <section className="relative bg-linear-to-br from-[#0B1120] via-[#0F1B3D] to-[#0B1120] py-24 px-6 text-white overflow-hidden">

  {/* Decorative Glow */}
  <div className="absolute top-0 left-0 w-96 h-96 bg-[#10B981]/20 blur-3xl rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1E3A8A]/20 blur-3xl rounded-full"></div>

  {/* Section Heading */}
  <div className="text-center max-w-3xl mx-auto relative z-10">
    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
      Growing Together With Our Members
    </h2>
    <p className="mt-4 text-gray-300 text-lg">
      Trusted by thousands of members who believe in financial growth,
      security, and transparency.
    </p>
  </div>

  {/* Stats Grid */}
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-7xl mx-auto relative z-10">
    {stats.map((stat, index) => {
      const Icon = stat.icon

      return (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 text-center border border-white/10 hover:border-[#10B981] hover:scale-105 transition duration-500 shadow-xl"
        >
          {/* Icon */}
          <div className="flex justify-center mb-4 text-[#10B981]">
            <Icon size={40} />
          </div>

          {/* Counter */}
          <h3 className="text-4xl font-bold text-white">
            <CountUp end={stat.value} duration={3} />
            {stat.suffix}
          </h3>

          {/* Title */}
          <p className="mt-3 text-gray-400 text-sm uppercase tracking-widest">
            {stat.title}
          </p>
        </motion.div>
      )
    })}
  </div>
</section>

  )
}
