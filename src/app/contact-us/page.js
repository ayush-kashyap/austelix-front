import { Clock, Mail, MailOpen, Map, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import Footer from "@/components/footer";
import Header from "@/components/header";
import PathSection from "@/components/path-section";
import SocialLinks from "@/components/social-links";
import SplitList from "@/components/split-list";
import { EMAIL, LOCATION, PHONE, PHONE_HREF } from "@/data/site";
import ContactForm from "./contact-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us — Austelix",
  description:
    "Have a problem worth solving or a product in mind? Get in touch with the Austelix team. We reply within one to two business days.",
  path: "/contact-us",
});

const DETAILS = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: PhoneCall, label: "Phone", value: PHONE, href: PHONE_HREF },
  { icon: MapPin, label: "Location", value: LOCATION, note: "Working with teams everywhere" },
  { icon: Clock, label: "Response time", value: "1–2 business days" },
];

const STEPS = [
  {
    icon: MailOpen,
    title: "We read it",
    description:
      "Your message lands with the team directly, not in a ticket queue. We read every one.",
  },
  {
    icon: MessageCircle,
    title: "We reply",
    description:
      "You'll hear back from a real person within one to two business days, usually sooner.",
  },
  {
    icon: Map,
    title: "We map next steps",
    description:
      "A short call to understand the problem and figure out exactly where we can help.",
  },
];

const FAQS = [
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

export default function ContactUs() {
  return (
    <>
      <Header active="contact" />
      <main id="main" tabIndex={-1} className="font-manrope text-ink outline-none">
        <section aria-labelledby="page-heading" className="bg-canvas">
          <div className="ax-container grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
            <div>
              <h1 id="page-heading" className="ax-h1 max-w-[12ch]">
                Let&apos;s build something that <span className="text-brand">matters.</span>
              </h1>
              <p className="mt-7 max-w-[50ch] text-lg leading-relaxed text-ink-2">
                Have a problem worth solving, a product in mind, or just want to talk? Tell
                us what you&apos;re working on. Every message reaches the team directly.
              </p>

              <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {DETAILS.map(({ icon: Icon, label, value, note, href }) => (
                  <div key={label} className="relative pl-[38px]">
                    <dt className="text-sm text-ink-2">
                      <Icon size={22} strokeWidth={1.7} aria-hidden="true" className="absolute left-0 top-0.5 text-brand" />
                      {label}
                    </dt>
                    <dd className="mt-0.5 font-bold">
                      {href ? (
                        <a href={href} className="ax-focus -my-1.5 inline-block rounded-sm py-1.5 transition-colors hover:text-brand-text">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                      {note && <span className="block text-sm font-normal text-ink-2">{note}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
              <SocialLinks className="mt-9" />
            </div>

            <div className="self-start rounded-2xl border border-line bg-surface p-6 sm:p-9 lg:p-10">
              <ContactForm />
            </div>
          </div>
        </section>

        <PathSection id="next-heading" title="After you hit send" steps={STEPS} surface />

        <SplitList id="faq-heading" title="Questions, answered" items={FAQS} />
      </main>
      <Footer />
    </>
  );
}
