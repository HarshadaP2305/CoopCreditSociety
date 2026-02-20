import "./globals.css"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ReactNode } from "react"

export const metadata = {
  title: "Credit Cooperative Society",
  description: "Trusted financial growth partner",
}

export default function RootLayout({ children }:{children: React.ReactNode}) 
{
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}                                                                                                                                                                             