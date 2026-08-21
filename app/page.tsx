import Hero from "@/components/sections/Hero";
import CreativesMarquee from "@/components/sections/CreativesMarquee";
import LiveResults from "@/components/sections/LiveResults";
import BigStats from "@/components/sections/BigStats";
import ProblemSolution from "@/components/sections/ProblemSolution";
import Services from "@/components/sections/Services";
import ItServices from "@/components/sections/ItServices";
import Process from "@/components/sections/Process";
import CaseStudies from "@/components/sections/CaseStudies";
import Portfolio from "@/components/sections/Portfolio";

export default function Home() {
  return (
    <>
      <Hero />
      <CreativesMarquee />
      <LiveResults />
      <BigStats />
      <ProblemSolution />
      <Services />
      <ItServices />
      <Process />
      <CaseStudies />
      <Portfolio />
    </>
  );
}
