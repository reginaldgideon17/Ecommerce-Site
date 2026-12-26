import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./RegisterPage.css";

export default function RegisterPage() {
  const navigate = useNavigate();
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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/account");
          }}
        >
          <label>
            Full name
            <input required placeholder="Your name" />
          </label>
          <label>
            Email address
            <input required type="email" placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input
              required
              type="password"
              minLength="8"
              placeholder="At least 8 characters"
            />
          </label>
          <label className="register-optin">
            <input type="checkbox" /> Send me thoughtful notes about new things
            and good deals.
          </label>
          <button className="button button--primary register-submit">
            Create account <ArrowRight size={15} />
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
