import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "../../store/StoreContext.jsx";
import { formatPrice } from "../../data/products.js";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const { cart, cartTotal } = useStore();
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const shipping = cartTotal >= 50 || cartTotal === 0 ? 0 : 8.95;
  const steps = ["Shipping", "Payment", "Review"];
  return (
    <div className="checkout-page wrap">
      <Link to="/" className="checkout-logo">
        <span className="brand-mark">N</span>
        <span className="brand-name">
          nova<span>market</span>
        </span>
      </Link>
      <div className="checkout-top">
        <Link to="/cart">
          <ArrowLeft size={14} /> Back to bag
        </Link>
        <span>
          <LockKeyhole size={13} /> Secure checkout
        </span>
      </div>
      <div className="checkout-progress">
        {steps.map((label, index) => (
          <div
            className={`checkout-progress-step ${step >= index + 1 ? "active" : ""} ${step > index + 1 ? "complete" : ""}`}
            key={label}
          >
            <span>{step > index + 1 ? <Check size={13} /> : index + 1}</span>
            <strong>{label}</strong>
            {index < 2 && <i />}
          </div>
        ))}
      </div>
      <div className="checkout-layout">
        <div className="checkout-form-card">
          <h1>{steps[step - 1]} details</h1>
          {step === 1 && (
            <>
              <p className="checkout-intro">
                Where should we send your good stuff?
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(2);
                }}
              >
                <div className="checkout-fields">
                  <label className="field-wide">
                    Email address
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="field-wide">
                    Full name
                    <input required placeholder="Your name" />
                  </label>
                  <label className="field-wide">
                    Street address
                    <input required placeholder="123 Main Street" />
                  </label>
                  <label>
                    City
                    <input required placeholder="City" />
                  </label>
                  <label>
                    ZIP code
                    <input required placeholder="00000" />
                  </label>
                  <label>
                    State
                    <input required placeholder="State" />
                  </label>
                  <label>
                    Country
                    <select defaultValue="United States">
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                    </select>
                  </label>
                </div>
                <label className="checkout-checkbox">
                  <input type="checkbox" /> My billing address is the same as my
                  shipping address
                </label>
                <button className="button button--primary checkout-continue">
                  Continue to payment <ArrowRight size={15} />
                </button>
              </form>
            </>
          )}
          {step === 2 && (
            <>
              <p className="checkout-intro">
                All the usual ways to pay, safe and sound.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(3);
                }}
              >
                <div className="payment-choice">
                  <label>
                    <input type="radio" name="payment" defaultChecked /> Credit
                    / debit card <span>VISA　Mastercard</span>
                  </label>
                  <div className="checkout-fields">
                    <label className="field-wide">
                      Card number
                      <input required placeholder="1234  5678  9012  3456" />
                    </label>
                    <label>
                      Expiry date
                      <input required placeholder="MM / YY" />
                    </label>
                    <label>
                      Security code
                      <input required placeholder="CVC" />
                    </label>
                  </div>
                </div>
                <label className="payment-choice payment-simple">
                  <input type="radio" name="payment" /> PayPal{" "}
                  <span>PayPal</span>
                </label>
                <label className="payment-choice payment-simple">
                  <input type="radio" name="payment" /> Apple Pay{" "}
                  <span>Pay</span>
                </label>
                <button className="button button--primary checkout-continue">
                  Continue to review <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="checkout-back-step"
                  onClick={() => setStep(1)}
                >
                  <ArrowLeft size={14} /> Back to shipping
                </button>
              </form>
            </>
          )}
          {step === 3 && (
            <>
              <p className="checkout-intro">
                One last look. You're almost there.
              </p>
              <div className="review-shipping">
                <div>
                  <strong>Ship to</strong>
                  <span>Your shipping address</span>
                </div>
                <button onClick={() => setStep(1)}>Edit</button>
              </div>
              <div className="review-shipping">
                <div>
                  <strong>Payment method</strong>
                  <span>Credit / debit card ending in ••••</span>
                </div>
                <button onClick={() => setStep(2)}>Edit</button>
              </div>
              <div className="checkout-order-list">
                {cart.length ? (
                  cart.map((item) => (
                    <div key={item.id}>
                      <img src={item.image} alt="" />
                      <span>
                        {item.name} <small>× {item.quantity}</small>
                      </span>
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                    </div>
                  ))
                ) : (
                  <p>Your order items will appear here.</p>
                )}
              </div>
              <button
                className="button button--primary checkout-continue"
                onClick={() => navigate("/order-success")}
              >
                Place your order <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="checkout-back-step"
                onClick={() => setStep(2)}
              >
                <ArrowLeft size={14} /> Back to payment
              </button>
            </>
          )}
        </div>
        <aside className="checkout-summary">
          <h2>Your order</h2>
          {cart.length ? (
            cart.map((item) => (
              <div className="checkout-summary-product" key={item.id}>
                <div className="checkout-summary-image">
                  <img src={item.image} alt="" />
                  <span>{item.quantity}</span>
                </div>
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.color}</small>
                </div>
                <b>{formatPrice(item.price * item.quantity)}</b>
              </div>
            ))
          ) : (
            <p className="checkout-empty">Your shopping bag is empty.</p>
          )}
          <div className="checkout-summary-totals">
            <div>
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div>
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="checkout-grand-total">
              <strong>Total</strong>
              <strong>{formatPrice(cartTotal + shipping)}</strong>
            </div>
          </div>
          <div className="checkout-trust">
            <ShieldCheck size={16} />
            <span>Your information is encrypted and secure.</span>
          </div>
        </aside>
      </div>
      <div className="checkout-footer">
        Questions? <a href="mailto:hello@novamarket.shop">We're here to help</a>{" "}
        · © 2025 Nova Market
      </div>
    </div>
  );
}
