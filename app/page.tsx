import CTA from "@/components/CTA";
import { FeaturesSection } from "@/components/features/FeaturesSelection"
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/how-it-works/HowItWorksSection";


export default function Home() {
  return (
    <div className="">
      <Hero/>
      <FeaturesSection/>
      <HowItWorks/>
      <CTA/>
    </div>
  );
}
