import BarField from "./bar-field";
import ButtonLink, { buttonClass } from "./button-link";
import Footer from "./footer";
import Header from "./header";

/** Shared layout for "not found" pages. `primary` is { href, label } or { onClick, label }. */
export default function ErrorPage({ active, title, text, primary, children }) {
  return (
    <>
      <Header active={active} />
      <main id="main" tabIndex={-1} className="flex-1 overflow-hidden outline-none font-manrope text-ink">
        <div className="ax-container grid gap-14 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-32">
          <div>
            <h1 className="ax-h1">{title}</h1>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-ink-2">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {primary.href ? (
                <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
              ) : (
                <button type="button" onClick={primary.onClick} className={buttonClass()}>
                  {primary.label}
                </button>
              )}
              <ButtonLink href="/contact-us" variant="secondary">
                Contact us
              </ButtonLink>
            </div>
            {children}
          </div>
          <BarField animate cols={12} rows={8} from={0} to={0.25} className="hidden lg:block" />
        </div>
      </main>
      <Footer />
    </>
  );
}
