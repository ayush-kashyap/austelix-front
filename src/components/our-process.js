import { Code2, Compass, PenTool, Rocket, Search } from "lucide-react";
import PathSection from "./path-section";

const STEPS = [
  { title: "Discover", description: "We understand your problems and requirements.", icon: Search },
  { title: "Plan", description: "We create a strategy and roadmap for the solution.", icon: Compass },
  { title: "Design", description: "Stunning designs that feel easy to use.", icon: PenTool },
  { title: "Develop", description: "We build sustainable, robust, and powerful products.", icon: Code2 },
  { title: "Launch", description: "We test, optimize, and launch with confidence.", icon: Rocket },
];

function OurProcess() {
  return (
    <PathSection
      id="process-heading"
      title="From complex problems to impactful solutions"
      intro="We follow a user-centric process that ensures clarity, quality, and robust solutions that fill the gap."
      steps={STEPS}
    />
  );
}

export default OurProcess;
