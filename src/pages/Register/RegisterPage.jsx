import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../store/AuthContext.jsx";
import "./RegisterPage.css";
import { useLocation } from "react-router-dom";
export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const location = useLocation();
const from = location.state?.from?.pathname || "/account";
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    setError("");
    setSubmitting(true);

    try {
      await register(name, email, password);
      navigate(from);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="register-page wrap">
      <div className="register-intro">
        <span className="eyebrow">A LITTLE MORE PERSONAL</span>
        <h1>
          Good tech finds.
          <br />
          <span>Your kind of thing.</span>
        </h1>
        <p>
          Create an account for faster checkout, saved favorites, and order
          updates that find you.
        </p>
        <div className="register-perks">
          <span>✦ Your wish list, all in one place</span>
          <span>✦ Easy order tracking</span>
          <span>✦ First to know about the good stuff</span>
        </div>
      </div>
      <div className="register-card">
        <span className="eyebrow">JOIN TECHNOVA</span>
        <h2>Let's get you set up.</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Email address
            <input
              required
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Password
            <input
              required
              type="password"
              minLength="8"
              maxLength="72"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label className="register-optin">
            <input type="checkbox" /> Send me thoughtful notes about new things
            and good deals.
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="button button--primary register-submit"
            disabled={submitting}
          >
            {submitting ? "Creating account..." : "Create account"}{" "}
            <ArrowRight size={15} />
          </button>
        </form>
        <p className="register-terms">
          By joining, you agree to our <a href="#terms">Terms</a> and{" "}
          <a href="#privacy">Privacy Policy</a>.
        </p>
        <div className="register-signin">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}