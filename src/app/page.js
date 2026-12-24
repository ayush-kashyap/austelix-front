import Header from "@/components/header";
import WelcomeScreen from "@/components/welcome-screen";
import WhyWeExist from "@/components/why-we-exist";
import DiscoverBuildImpact from "@/components/discover-build-impact";
import WhatWeDo from "@/components/what-we-do";
import OurProcess from "@/components/our-process";
import WhatGuidesUs from "@/components/what-guides-us";
import InsightsUpdates from "@/components/insights-updates";
import FinalCta from "@/components/final-cta";
import Footer from "@/components/footer";
import { pageMetadata } from "@/lib/metadata";

const title = "Austelix: Intelligent Core, Powerful Brands";
const description =
  "Austelix builds intelligent digital products that simplify challenges and create meaningful outcomes.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Header active="home" />
      <main id="main" tabIndex={-1} className="outline-none">
        <WelcomeScreen />
        <WhyWeExist />
        <DiscoverBuildImpact />
        <WhatWeDo />
        <OurProcess />
        <WhatGuidesUs />
        <InsightsUpdates />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
