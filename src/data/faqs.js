import { ABOUT, EMAIL, LOCATION, PHONE } from "./site";

/**
 * Questions shown on the pages and repeated in their structured data, so the
 * two always match. Start each answer with the answer: search engines and AI
 * assistants quote the first sentence.
 */
export const HOME_FAQS = [
  { title: "What is Austelix?", description: ABOUT },
  {
    title: "What services does Austelix offer?",
    description:
      "Austelix offers AI solutions, web development, mobile app development, UI/UX design, brand identity, e-commerce, digital marketing and SEO, performance optimization, and ongoing support and maintenance.",
  },
  {
    title: "Where is Austelix based?",
    description: `Austelix is based in ${LOCATION}, and works with teams everywhere.`,
  },
  {
    title: "Who founded Austelix?",
    description:
      "The founding members of Austelix are Jayesh Chaubey (CEO), Ayush Kashyap (CTO), and Snehil Singh (CPO).",
  },
  {
    title: "How do I start a project with Austelix?",
    description: `Send a message through the contact page, email ${EMAIL}, or call ${PHONE}. The team replies within one to two business days.`,
  },
];

export const SERVICE_FAQS = [
  {
    title: "How can we work with Austelix?",
    description:
      "In one of four ways: a fixed-scope project build, a dedicated team, advisory and architecture on a retainer, or staff augmentation, where our engineers join your existing team.",
  },
  {
    title: "Who owns the code?",
    description:
      "You do, always. Every project ends with a clean handover, including the documentation.",
  },
  {
    title: "How long does an MVP take?",
    description:
      "Weeks, not quarters. We focus on a real, usable first version, built so it won't have to be thrown away later.",
  },
  {
    title: "Which technologies do you use?",
    description:
      "Mainly React, Next.js, TypeScript, Node.js, Python, React Native, and PostgreSQL, running on AWS with Docker and CI/CD.",
  },
  {
    title: "Can you take over an existing product?",
    description:
      "Yes. We work with ideas, stalled builds, and products that need to scale. Code reviews, security checks, and speed tuning help find what is slowing a product down.",
  },
];

export const CONTACT_FAQS = [
  {
    title: "What kind of projects do you take on?",
    description:
      "We focus on products that solve real problems, from early concepts to scaling existing platforms. If there's a meaningful challenge behind it, we're interested.",
  },
  {
    title: "How quickly will I hear back?",
    description:
      "Typically within one to two business days. For time-sensitive matters, mention it in your message and we'll prioritize.",
  },
  {
    title: "Do you work with early-stage teams?",
    description:
      "Yes. Some of the best products start as a rough idea. We're happy to help shape it from the ground up.",
  },
];
