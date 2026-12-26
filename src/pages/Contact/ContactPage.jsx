import { useState } from "react";
import {
  ArrowRight,
  Clock3,
  Headphones,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import PageHero from "../../components/PageHero.jsx";
import "./ContactPage.css";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="contact-page">
      <PageHero
        title="We're all ears."
        description="A question, a conundrum, a hello? We're real humans, and we'd love to hear from you."
      />
      <div className="wrap contact-layout">
        <section className="contact-form-card">
          <span className="eyebrow">DROP US A NOTE</span>
          <h2>{sent ? "That's in our inbox." : "What's on your mind?"}</h2>
          <p>
            {sent
              ? "Thanks for getting in touch. We'll be back with you shortly."
              : "We usually get back to you within one business day."}
          </p>
          {sent ? (
            <div className="contact-sent">
              <span>
                <Send />
              </span>
              <strong>Message sent, successfully.</strong>
              <small>Keep an eye on your inbox. We'll take it from here.</small>
              <button onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="contact-fields">
                <label>
                  Your name
                  <input required placeholder="What should we call you?" />
                </label>
                <label>
                  Email address
                  <input required type="email" placeholder="you@example.com" />
                </label>
                <label className="contact-wide">
                  What can we help with?
                  <select defaultValue="">
                    <option value="" disabled>
                      Pick a topic
                    </option>
                    <option>Order question</option>
                    <option>Product advice</option>
                    <option>Returns and shipping</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="contact-wide">
                  Your message
                  <textarea
                    required
                    rows="5"
                    placeholder="Tell us a little more..."
                  />
                </label>
              </div>
              <button className="button button--primary">
                Send your message <ArrowRight size={15} />
              </button>
            </form>
          )}
        </section>
        <aside className="contact-aside">
          <div className="contact-aside-card">
            <span className="contact-icon">
              <MessageCircle />
            </span>
            <h3>Talk to a human.</h3>
            <p>Need a hand right now? Our team is just a call away.</p>
            <a href="tel:+18005550124">
              1 (800) 555-0124 <ArrowRight size={13} />
            </a>
          </div>
          <div className="contact-aside-card">
            <span className="contact-icon">
              <Clock3 />
            </span>
            <h3>When we're around.</h3>
            <p>
              Monday–Friday, 9am–6pm EST
              <br />
              Saturday, 10am–4pm EST
            </p>
            <small>Closed Sundays (we recharge, too).</small>
          </div>
          <div className="contact-aside-card">
            <span className="contact-icon">
              <MapPin />
            </span>
            <h3>Good things start here.</h3>
            <p>
              Made with care in New York, NY.
              <br />
              Serving good people everywhere.
            </p>
            <span className="contact-email">
              <Headphones size={14} /> hello@novamarket.shop
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
