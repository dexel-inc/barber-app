import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Barbers } from "@/components/barbers"
import { Services } from "@/components/services"
import { Local } from "@/components/local"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Barbers />
        <Services />
        <Local />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
