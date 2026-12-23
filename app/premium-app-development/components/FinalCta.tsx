import { email } from "../data";
import { ContactForm } from "./ContactForm";
import { ExternalArrow, WhatsAppButton, rv } from "./ui";

/**
 * Closing call to action on every page. The quote form sits right here (five short fields)
 * instead of behind a button, and WhatsApp and email are offered for people who prefer to talk.
 */
export function FinalCta() {
  return (
    <section className="final" id="contact" aria-labelledby="final-title">
      <div className="final-bg" aria-hidden="true"></div>
      <div className="wrap final-grid">
        <div className="final-copy">
          <span className="eyebrow" {...rv()}>
            Free quote
          </span>
          <h2 className="final-h" id="final-title" {...rv(".05s")}>
            Tell us about your <em>app.</em>
          </h2>
          <p className="lede" {...rv(".15s")}>
            Whether it is an idea, a prototype or an app that needs work, a senior member of the team replies within one working day with
            questions, a suggested next step and a price range. No obligation.
          </p>
          <div className="final-contact" {...rv(".2s")}>
            <WhatsAppButton label="Chat on WhatsApp" />
            <a className="btn btn-ghost" href={`mailto:${email}`}>
              {email} <ExternalArrow />
            </a>
          </div>
        </div>
        <div className="inq-card" {...rv(".1s")}>
          <span className="label">Free quote · 1 minute</span>
          <ContactForm compact />
        </div>
      </div>
    </section>
  );
}
