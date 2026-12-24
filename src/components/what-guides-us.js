import SplitList from "./split-list";

const PRINCIPLES = [
  {
    title: "User First",
    description: "Every decision begins with the needs of the people we serve.",
  },
  {
    title: "Simplicity Matters",
    description: "The best products solve complex problems with simple experiences.",
  },
  {
    title: "Long-Term Thinking",
    description: "We build for sustainability, not short-term attention.",
  },
  {
    title: "Continuous Improvement",
    description: "Every product can become better through learning and iteration.",
  },
];

function WhatGuidesUs() {
  return (
    <SplitList
      id="principles-heading"
      title="Principles that shape our work"
      items={PRINCIPLES}
    />
  );
}

export default WhatGuidesUs;
