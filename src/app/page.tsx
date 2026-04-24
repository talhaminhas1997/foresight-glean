import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { ProblemStatement } from "@/components/landing/ProblemStatement";
import { ForesightDiagram } from "@/components/landing/ForesightDiagram";
import { Capabilities } from "@/components/landing/Capabilities";
import { BuiltOnGlean } from "@/components/landing/BuiltOnGlean";
import { WhyNow } from "@/components/landing/WhyNow";
import { CTAFooter } from "@/components/landing/CTAFooter";

export default function Landing() {
  return (
    <main className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <ProblemStatement />
      <ForesightDiagram />
      <Capabilities />
      <BuiltOnGlean />
      <WhyNow />
      <CTAFooter />
    </main>
  );
}
