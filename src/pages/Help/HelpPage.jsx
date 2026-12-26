import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, PackageSearch } from "lucide-react";
import PageHero from "../../components/PageHero.jsx";
import "./HelpPage.css";

const faqs = [
  [
    "Where is my order?",
    "Head to Track your order and enter the order number from your confirmation email. We’ll show you the latest update.",
  ],
  [
    "How long does shipping take?",
    "Most orders ship within one business day. Standard delivery usually takes 3–5 business days. Shipping is free on orders over $50.",
  ],
  [
    "Can I return something?",
    "Of course. You have 30 days from delivery to return an item in its original condition. Visit our Shipping & Returns page for the details.",
  ],
  [
    "Can you help me choose a device?",
    "That’s what we’re here for. Tell us what matters to you and a real person on our team will help you find a good fit.",
  ],
  [
    "What payment methods do you accept?",
    "We accept major credit and debit cards, PayPal, Apple Pay, and other options shown during checkout.",
  ],
];

export default function HelpPage() {
  return (
    <div className="help-page">
      <PageHero
        title="A hand, when you need one."
        description="Quick answers, real people, and a little less guesswork."
      />
      <section className="wrap help-content">
        <div className="help-quick-links">
          <Link to="/track-order">
            <PackageSearch />
            <span>
              <strong>Track an order</strong>
              <small>See where your delivery is.</small>
            </span>
            <ArrowRight />
          </Link>
          <Link to="/contact">
            <MessageCircle />
            <span>
              <strong>Talk to a human</strong>
              <small>We’re here and happy to help.</small>
            </span>
            <ArrowRight />
          </Link>
        </div>
        <div className="faq-wrap">
          <div className="faq-heading">
            <span className="eyebrow">THE QUICK ANSWERS</span>
            <h2>Frequently asked questions.</h2>
          </div>
          {faqs.map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary>
                {question}
                <span>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <p className="help-more">
          Still have a question?{" "}
          <Link to="/contact">Send us a note and we’ll get back to you.</Link>
        </p>
      </section>
    </div>
  );
}
