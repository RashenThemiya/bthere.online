import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import emailjs from "@emailjs/browser";

const SUPPORT_EMAIL = "info@pentarixlabs.com";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function DeleteAccountPage() {
  const [status, setStatus] = useState("idle");
  const [mailtoLink, setMailtoLink] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name) => String(data.get(name) ?? "").trim();

    const subject = "Bthere account deletion request";
    const message = [
      "ACCOUNT DELETION REQUEST",
      "",
      `Username: ${value("username")}`,
      `Phone number: ${value("phone")}`,
      `Email: ${value("email")}`,
      "",
      "Reason:",
      value("reason"),
    ].join("\n");

    setMailtoLink(
      `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    );
    setStatus("sending");

    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error("EmailJS is not configured.");
      }

      // Same variable names as the contact form, so both share one EmailJS template.
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          customer_name: value("username"),
          email: value("email"),
          phone: value("phone"),
          company: "Account deletion request",
          message,
          subject,
          to_email: SUPPORT_EMAIL,
        },
        { publicKey: PUBLIC_KEY },
      );

      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <main className="contact-page page-main container">
      <section className="contact-intro" aria-labelledby="delete-account-title">
        <div>
          <p className="privacy-eyebrow">Your Bthere account</p>
          <h1 id="delete-account-title">Delete your <span>account.</span></h1>
        </div>
        <p className="contact-intro-copy">Send us a request to delete your Bthere Customer or Provider account and the personal information linked to it.</p>
      </section>

      <div className="contact-layout">
        <section className="privacy-content" aria-label="About account deletion">
          <section>
            <h2>How it works</h2>
            <p>1. Fill in the form with the details registered on your Bthere account.</p>
            <p>2. We contact you to confirm that the account is yours.</p>
            <p>3. Once confirmed, we delete your account.</p>
          </section>
          <section>
            <h2>What is deleted</h2>
            <p>Your account and profile details, and other personal information we no longer need.</p>
          </section>
          <section>
            <h2>What we may keep</h2>
            <p>Some records, such as bookings, payments and open disputes, may be kept where the law requires it or a legitimate claim is ongoing. See sections 14 and 15 of our <Link className="inline-link" to="/privacy-policy">Privacy Policy</Link>.</p>
          </section>
          <section>
            <h2>Prefer email?</h2>
            <p>Write to <a className="inline-link" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with your username, phone number and reason.</p>
          </section>
        </section>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <p className="contact-form-step">DELETION REQUEST</p>
            <h2>Tell us which account to delete.</h2>
          </div>

          <div className="contact-fields">
            <label className="contact-field">
              <span>Username <b>*</b></span>
              <input name="username" type="text" autoComplete="username" placeholder="Your Bthere username" pattern=".*\S.*" title="Enter your username" required />
            </label>
            <label className="contact-field">
              <span>Phone number <b>*</b></span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="07X XXX XXXX" pattern=".*[0-9].*" title="Enter your phone number" required />
            </label>
            <label className="contact-field contact-field-message">
              <span>Email address <b>*</b></span>
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
            <label className="contact-field contact-field-message">
              <span>Reason for deleting <b>*</b></span>
              <textarea name="reason" rows="4" placeholder="Tell us why you want to delete your account" required />
            </label>
          </div>

          <button className="button contact-submit" type="submit" disabled={status === "sending"}>
            <span>{status === "sending" ? "Sending your request…" : "Submit deletion request"}</span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </button>
          <p className={`contact-form-note contact-status-${status}`} role="status" aria-live="polite">
            {status === "idle" && "Your details are only used to handle this request."}
            {status === "sent" && "Your request has been sent. We’ll contact you to confirm it before deleting your account."}
            {status === "error" && (
              <>We couldn’t send your request. Please try again, or <a className="inline-link" href={mailtoLink}>send it by email</a>.</>
            )}
          </p>
        </form>
      </div>
    </main>
  );
}
