import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Demo } from "@/components/sections/Demo";
import { IndustrySolutions } from "@/components/sections/IndustrySolutions";
import { Pricing } from "@/components/sections/Pricing";
import { Advantages } from "@/components/sections/Advantages";
import { Testimonial } from "@/components/sections/Testimonial";
import { Blog } from "@/components/sections/Blog";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Demo />
        <IndustrySolutions />
        <Pricing />
        <Advantages />
        <Testimonial />
        <Blog />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
