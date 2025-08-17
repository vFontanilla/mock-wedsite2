import HeroSection from "../components/Main";
import TimerSection from "../components/TimerSection";

export default function Home() {
  return (
    <div className="font-sans">
      <HeroSection />
      <TimerSection />
      {/* <HeroSection /> */}
    </div>
  );
}