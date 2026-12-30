import { MotionConfig } from "motion/react";
import Hero from "../components/Hero";
import Reserve from "../components/Reserve";
import Deep from "../components/Deep";
import Sushi from "../components/Sushi";
import Tray from "../components/Tray";
import SushiCards from "../components/SushiCards";
import Shallows from "../components/Shallows";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[linear-gradient(#03060f,#0a1c47_20%,#082a52_45%,#041028_68%,#02070f_85%)]">
        <Hero />
        <Shallows />
        <Sushi />
        <SushiCards />
        <Deep />
        <Tray />
        <Reserve />
      </div>
    </MotionConfig>
  );
}