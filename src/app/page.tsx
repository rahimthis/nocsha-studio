import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import TrustBar from "@/components/sections/TrustBar";
// import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import WhyMe from "@/components/sections/WhyMe";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Services />
      <Portfolio />
      <WhyMe />
      <Process />
      <Testimonials />
      <FAQ />
      <Contact /> 
    </main>
  );
}