import Hero from "@/app/components/sections/Hero";
import Services from "@/app/components/sections/Services";
import TrustBar from "@/app/components/sections/TrustBar";
// import Services from "@/components/sections/Services";
import Portfolio from "@/app/components/sections/Portfolio";
import WhyMe from "@/app/components/sections/WhyMe";
import Process from "@/app/components/sections/Process";
import Testimonials from "@/app/components/sections/Testimonials";
import FAQ from "@/app/components/sections/FAQ";
import Contact from "@/app/components/sections/Contact";

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Nocsha Studio",
  url: "https://noscha-studio.vercel.app",
  description:
    "Healthcare and fitness website design agency.",
};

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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
    </main>
  );
}