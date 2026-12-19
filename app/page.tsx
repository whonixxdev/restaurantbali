import { AnimationMain } from "@/app/components/animations/AnimationMain";
import IntroSection from "@/app/components/sections/IntroSection";

export default function Home() {
  return (
    <>
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden bg-black text-white"
      >
        <AnimationMain />
      </section>

      <IntroSection />
    </>
  );
}