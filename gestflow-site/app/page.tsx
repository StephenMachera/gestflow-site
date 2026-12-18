import Hero from "./components/Hero";
import Download from "./components/Download";
import HowItWorks from "./components/HowItWorks";
import AppsSection from "./components/AppsSection";
import Marquee from "./components/Marquee";
import PipeDivider from "./components/PipeDivider";

export default function Home() {
  return (
    <>
      <main>
        <div className="hero-wrap">
          <Hero />
        </div>
        <Marquee />
        <Download />
        <PipeDivider />
        <HowItWorks />
        <AppsSection />
      </main>
    </>
  );
}
