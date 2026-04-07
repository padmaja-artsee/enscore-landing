import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { UseCases } from "@/components/landing/use-cases"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Visualizations } from "@/components/landing/visualizations"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <UseCases />
      <Features />
      <Visualizations />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  )
}
