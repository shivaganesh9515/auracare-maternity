import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesMarquee from "@/components/ServicesMarquee";
import Services from "@/components/Services";
import PathToParenthood from "@/components/PathToParenthood";
import Pricing from "@/components/Pricing";
import InsuranceMarquee from "@/components/InsuranceMarquee";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";

export default function Home() {
  return (
    <ScrollRevealProvider>
      <Header />

      <main className="flex-grow">
        <Hero />
        <ServicesMarquee />
        <Services />
        <PathToParenthood />
        <Pricing />
        <InsuranceMarquee />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </ScrollRevealProvider>
  );
}
