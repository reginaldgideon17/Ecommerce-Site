import { Link } from "react-router-dom";
import {
  AtSign,
  Camera,
  Play,
  Music2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="site-footer">
      <section className="newsletter wrap">
        <div>
          <span className="eyebrow eyebrow--light">THE NOVA NOTE</span>
          <h2>Good things, delivered.</h2>
          <p>
            Get first dibs on new drops, members-only deals, and a little
            inspiration.
          </p>
        </div>
        <form
          className="newsletter-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
          }}
        >
          {subscribed ? (
            <span className="newsletter-success">
              You're on the list. Look out for a note from us!
            </span>
          ) : (
            <>
              <input
                aria-label="Email address"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button aria-label="Subscribe">
                <ArrowRight size={19} />
              </button>
            </>
          )}
        </form>
        <div className="newsletter-orb newsletter-orb--one" />
        <div className="newsletter-orb newsletter-orb--two" />
      </section>
      <div className="footer-main wrap">
        <div className="footer-brand">
          <Link className="brand-lockup" to="/">
            <span className="brand-mark">N</span>
            <span className="brand-name">
              nova<span>market</span>
              <small>GOOD FINDS, EVERY DAY</small>
            </span>
          </Link>
          <p>
            Good finds. Better everyday.
            <br />
            Thoughtfully chosen for real life.
          </p>
          <div className="social-links">
            <a href="#facebook" aria-label="Facebook">
              <AtSign />
            </a>
            <a href="#instagram" aria-label="Instagram">
              <Camera />
            </a>
            <a href="#youtube" aria-label="YouTube">
              <Play />
            </a>
            <a href="#tiktok" aria-label="TikTok">
              <Music2 />
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/shop">All products</Link>
          <Link to="/category/clothing">Clothing</Link>
          <Link to="/category/shoes">Shoes</Link>
          <Link to="/category/furniture">Furniture</Link>
          <Link to="/category/home-kitchen">Home & kitchen</Link>
          <Link to="/deals">Deals & offers</Link>
        </div>
        <div className="footer-column">
          <h3>Here to help</h3>
          <Link to="/help">Help & FAQs</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/track-order">Track your order</Link>
          <Link to="/account">My account</Link>
          <Link to="/orders">Order history</Link>
          <Link to="/shipping-returns">Shipping & returns</Link>
        </div>
        <div className="footer-column footer-service">
          <div className="footer-service-icon">
            <ShieldCheck />
          </div>
          <h3>Shopping with confidence</h3>
          <p>
            Secure checkout, free shipping over $50, and easy 30-day returns.
          </p>
          <Link to="/about">
            Our promise <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© 2025 Nova Market. All rights reserved.</span>
        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <a href="#accessibility">Accessibility</a>
        </div>
        <span className="footer-made">
          Made for everyday life <span>✦</span>
        </span>
      </div>
    </footer>
  );
}
