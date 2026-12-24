import StageList from "./stage-list";

const STAGES = [
  {
    title: "Discover",
    lead: "Every meaningful journey begins with discovery.",
    description:
      "Our products help people uncover opportunities, gain knowledge, understand markets, and identify the next best step. Whether exploring ideas, information, or possibilities, we make discovery easier.",
  },
  {
    title: "Build",
    lead: "Ideas become valuable only when put into action.",
    description:
      "We build products that empower users to create, learn, invest, grow, and improve. Through thoughtful design and practical functionality, we help people turn intentions into results.",
  },
  {
    title: "Impact",
    lead: "The true measure of a product is the outcome it creates.",
    description:
      "We focus on solutions that generate lasting value for individuals, communities, and businesses. Every product we launch is designed to create measurable, meaningful impact.",
  },
];

function DiscoverBuildImpact() {
  return (
    <StageList
      id="philosophy-heading"
      title="Three movements turn a spark of insight into outcomes people can feel."
      stages={STAGES}
    />
  );
}

export default DiscoverBuildImpact;
