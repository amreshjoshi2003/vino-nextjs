import Hero from "@/components/home/Hero";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TechStack from "@/components/home/TechStack";
import ProjectImpact from "@/components/home/ProjectImpact";
import WebsiteShowcase from "@/components/home/WebsiteShowcase";
import DesignPhilosophy from "@/components/home/DesignPhilosophy";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <TechStack />
      <ProjectImpact />
      <WebsiteShowcase />
      <DesignPhilosophy />
    </>
  );
}