import Banner from "@/components/homepage/Banner";
import CitySection from "@/components/homepage/CitySection";
import HowItWorks from "@/components/homepage/HowItWorks";
import StakeholderSection from "@/components/homepage/Stakeholder";
import StatSection from "@/components/homepage/StatSection";

export default function Home() {
  return (
    <div className="dark:bg-[#0F172A]">
      <Banner/>
      <StatSection/>
      <StakeholderSection/>
       <CitySection />
      <HowItWorks/>
    </div>
  );
}
