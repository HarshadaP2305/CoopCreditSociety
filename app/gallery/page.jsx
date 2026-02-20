import Image from "next/image"

export default function Gallery() {
  return (
    <section className="p-10 grid md:grid-cols-3 gap-6">
      <Image src="/images/bank.jpg" width={300} height={200} alt="gallery" />
      <Image src="/images/loan.jpg" width={300} height={200} alt="gallery" />
      <Image src="/images/saving.jpg" width={300} height={200} alt="gallery" />
    </section>
  )
}
