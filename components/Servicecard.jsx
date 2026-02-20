"use client"
import Image from "next/image"
import { motion } from "framer-motion"

export default function ServiceCard({ title, image, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-lg shadow-md p-4"
    >
      <Image
        src={image}
        alt={title}
        width={300}
        height={200}
        className="rounded"
      />
      <h3 className="text-xl font-bold mt-4">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  )
}
