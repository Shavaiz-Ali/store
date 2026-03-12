import { HeroSection } from "@/components/landing/hero-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { FeaturedProductsSection } from "@/components/landing/featured-products-section"
import { LuckyDrawSection } from "@/components/landing/lucky-draw-section"
import { SellersSection } from "@/components/landing/sellers-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { CtaSection } from "@/components/landing/cta-section"
import { Footer } from "@/components/common/footer"
import { Navbar } from "@/components/common/navbar"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <LuckyDrawSection />
        <FeaturedProductsSection />
        <SellersSection />
        <FeaturesSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
