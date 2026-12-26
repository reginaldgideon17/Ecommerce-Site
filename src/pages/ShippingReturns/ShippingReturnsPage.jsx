import { Link } from "react-router-dom";
import { ArrowRight, Box, RefreshCw, Truck } from "lucide-react";
import PageHero from "../../components/PageHero.jsx";
import "./ShippingReturnsPage.css";

export default function ShippingReturnsPage() {
  return (
    <div className="shipping-page">
      <PageHero
        title="Getting it to you, made easy."
        description="The useful details on delivery, returns, and everything in between."
      />
      <div className="wrap shipping-content">
        <div className="shipping-cards">
          <article>
            <span>
              <Truck />
            </span>
            <h2>Shipping</h2>
            <p>
              Free standard shipping on orders over $50. Most orders leave us
              within one business day.
            </p>
            <strong>Standard delivery · 3–5 business days</strong>
            <strong>Express delivery · 1–2 business days</strong>
            <small>
              Delivery times are estimates and may vary by location.
            </small>
          </article>
          <article>
            <span>
              <RefreshCw />
            </span>
            <h2>Easy returns</h2>
            <p>
              Changed your mind? Return eligible items within 30 days of
              delivery, in their original condition.
            </p>
            <strong>Start a return from your account</strong>
            <strong>Or get in touch with our support team</strong>
            <small>
              Some exclusions apply to opened or personalized products.
            </small>
          </article>
          <article>
            <span>
              <Box />
            </span>
            <h2>Order updates</h2>
            <p>
              We’ll email your tracking details as soon as your package is on
              the move.
            </p>
            <strong>Order number starts with TN-</strong>
            <strong>Track updates any time online</strong>
            <small>Questions? We’re always happy to help.</small>
          </article>
        </div>
        <div className="shipping-help">
          <p>Need help with an order or return?</p>
          <Link className="button button--primary" to="/contact">
            Talk to our team <ArrowRight size={14} />
          </Link>
          <Link className="shipping-track" to="/track-order">
            Track an order instead →
          </Link>
        </div>
      </div>
    </div>
  );
}
