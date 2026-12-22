import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Automation from "@/components/sections/Automation";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Automation />
      <FeaturedWork />
      <Process />
      <FAQ />
      <CTA />
    </>
  );
}
