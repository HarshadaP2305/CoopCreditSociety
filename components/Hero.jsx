"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import Link from "next/link"


export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-[#0F172A] via-[#1E3A8A] to-[#0F172A] text-white py-24 px-6">

      {/* Decorative Blur Circles */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-400 opacity-20 rounded-full blur-3xl"></div>

      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, x: -60 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { staggerChildren: 0.3 }
            }
          }}
        >

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="text-4xl md:text-6xl font-extrabold leading-tight"
          >
            Empowering Your
            <span className="text-yellow-400"> Financial Future</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
            className="mt-6 text-lg text-gray-200 max-w-lg"
          >
            Join our trusted Credit Cooperative Society and experience secure
            savings, low-interest loans, and transparent financial services
            tailored for our valued members.
          </motion.p>

          {/* Buttons */}
      <motion.div
  
           variants={{
           hidden: { opacity: 0 },
           visible: { opacity: 1 }
           }}
           className="mt-8 flex gap-4"
          >
         <Link href="/members">
           <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-300 shadow-lg">
             Become a Member
            </button>
          </Link>

          <Link href="/services">
             <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-[#1E3A8A] transition duration-300">
                 Explore Services
             </button>
          </Link>
      </motion.div>
      </motion.div>


        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-blue-600 opacity-20 blur-2xl rounded-xl"></div>

          <Image
            src="/images/bank.jpg"
            alt="Credit Society"
            width={600}
            height={400}
            className="relative rounded-2xl shadow-2xl border border-white/20"
          />
        </motion.div>

      </div>
    </section>
  )
}

