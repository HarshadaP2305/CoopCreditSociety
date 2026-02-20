import Hero from "@/components/Hero"
import Servicecard from "@/components/Servicecard"

export default function Home() {
  return (
    <>
      <Hero />
      <section className="p-10 grid md:grid-cols-3 gap-6">
        <Servicecard
          title="Savings Account"
          image= "/images /saving jpg"
          desc="Safe and high-interest savings"
        />
        <Servicecard
          title="Loan Services"
          image="/images/loan.jpg"
          desc="Low-interest personal & business loans"
        />
        <Servicecard
          title="Member Support"
          image="/images/bank.jpg"
          desc="Dedicated support for all members"
        />
      </section>
    </>
  )
}

           

