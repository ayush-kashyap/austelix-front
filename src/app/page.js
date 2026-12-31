import Header from "@/components/header";
import WelcomeScreen from "@/components/welcome-screen";
import WhyWeExist from "@/components/why-we-exist";
import DiscoverBuildImpact from "@/components/discover-build-impact";
import WhatWeDo from "@/components/what-we-do";
import OurProcess from "@/components/our-process";
import WhatGuidesUs from "@/components/what-guides-us";
import InsightsUpdates from "@/components/insights-updates";
import SplitList from "@/components/split-list";
import JsonLd from "@/components/json-ld";
import FinalCta from "@/components/final-cta";
import Footer from "@/components/footer";
import { HOME_FAQS } from "@/data/faqs";
import { pageMetadata } from "@/lib/metadata";
import { faqPage } from "@/lib/structured-data";

const title = "Austelix | Software & AI Development Company in India";
const description =
  "Austelix designs and builds websites, mobile apps, AI solutions, and digital products that solve real problems. Based in Prayagraj, working everywhere.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={[faqPage(HOME_FAQS)]} />
      <Header active="home" />
      <main id="main" tabIndex={-1} className="outline-none">
        <WelcomeScreen />
        <WhyWeExist />
        <DiscoverBuildImpact />
        <WhatWeDo />
        <OurProcess />
        <WhatGuidesUs />
        <InsightsUpdates />
        <SplitList id="faq-heading" title="Austelix at a glance" items={HOME_FAQS} />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
