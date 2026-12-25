import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  privacyPolicySections as sections,
  privacyPolicyLastUpdated,
} from "../data.js";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="privacy-page container">
      <section
        className="privacy-header"
        aria-labelledby="privacy-title"
      >
        <p className="privacy-eyebrow">Legal</p>

        <h1 id="privacy-title">
          Privacy Policy
        </h1>

        <p className="privacy-updated">
          Last Updated: {privacyPolicyLastUpdated}
        </p>
      </section>

      <article className="privacy-content">
        {sections.map(({ title, paragraphs, link }) => (
          <section key={title}>
            <h2>{title}</h2>

            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {link && (
              <p><Link className="inline-link" to={link.to}>{link.label}</Link></p>
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
