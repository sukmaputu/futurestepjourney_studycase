import Hero from "./components/sections/home/Hero";
import PartnerMarquee from "./components/sections/home/Partner-marquee";
import BrandStatement from "./components/sections/home/Brand-statement";
import CareerChallenges from "./components/sections/home/Career-challenges";
import CtaSection from "./components/sections/home/Cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <PartnerMarquee />
      <BrandStatement />
      <CareerChallenges />
      <CtaSection />

      {/* Other sections */}
    </>
  );
}
