import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react";
import { useState } from "react";
import "./ForgotPasswordPage.css";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="forgot-page wrap">
      <div className="forgot-card">
        <span className="forgot-icon">
          {sent ? <MailCheck /> : <span>✳</span>}
        </span>
        <span className="eyebrow">
          {sent ? "CHECK YOUR INBOX" : "IT HAPPENS TO THE BEST OF US"}
        </span>
        <h1>
          {sent ? "A little reset is on its way." : "Forgot your password?"}
        </h1>
        <p>
          {sent
            ? "If that email belongs to an account, you’ll find a password reset link waiting for you."
            : "No worries. Enter the email linked to your account and we’ll send you a reset link."}
        </p>
        {!sent && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Email address
              <input type="email" required placeholder="you@example.com" />
            </label>
            <button className="button button--primary">
              Send reset link <ArrowRight size={15} />
            </button>
          </form>
        )}
        <Link className="forgot-back" to="/login">
          <ArrowLeft size={14} /> Back to sign in
        </Link>
      </div>
    </div>
  );
}
