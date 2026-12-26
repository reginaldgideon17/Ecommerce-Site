import { Link } from "react-router-dom";
import { ArrowRight, Check, PackageCheck } from "lucide-react";
import "./OrderSuccessPage.css";

export default function OrderSuccessPage() {
  return (
    <div className="success-page">
      <div className="success-card">
        <span className="success-check">
          <Check />
        </span>
        <span className="eyebrow">THAT'S A WRAP</span>
        <h1>
          Order placed.
          <br />
          <span>Good choice.</span>
        </h1>
        <p>
          Thanks for shopping with us. Your order is getting ready, and a
          confirmation is on its way to your inbox.
        </p>
        <div className="success-order-number">
          <span>ORDER NUMBER</span>
          <strong>#TN-284619</strong>
          <PackageCheck size={20} />
        </div>
        <div className="success-actions">
          <Link className="button button--primary" to="/track-order">
            Track your order <ArrowRight size={16} />
          </Link>
          <Link className="success-continue" to="/">
            Keep exploring
          </Link>
        </div>
        <small>
          Need a hand? <Link to="/contact">We're always here to help.</Link>
        </small>
      </div>
      <div className="success-decoration">
        <span>TN</span>
        <img
          src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=650&q=85"
          alt=""
        />
      </div>
    </div>
  );
}
