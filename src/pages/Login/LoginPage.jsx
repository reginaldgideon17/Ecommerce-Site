import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../store/AuthContext.jsx";
import { useLocation } from "react-router-dom";
import "./LoginPage.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const location = useLocation();
const from = location.state?.from?.pathname || "/account";

  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    setError("");
    setSubmitting(true);

    try {
      await login(email, password);
      navigate(from);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page wrap">
      <div className="auth-art">
        <span className="eyebrow eyebrow--light">WELCOME BACK</span>
        <h1>
          Your next
          <br />
          good thing
          <br />
          starts here.
        </h1>
        <p>Sign in for a more personal kind of shopping.</p>
        <div className="auth-art-shape">
          NM<span>✳</span>
        </div>
        <div className="auth-art-note">
          <ShieldCheck size={17} /> Your account, always yours.
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-panel-head">
          <span className="eyebrow">YOUR NOVA MARKET ACCOUNT</span>
          <h2>Good to have you back.</h2>
          <p>Sign in to pick up where you left off.</p>
        </div>
        <form onSubmit={handleSubmit}>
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
            <span className="password-input">
              <input
                required
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </span>
          </label>
          <div className="auth-form-options">
            <label>
              <input type="checkbox" /> Keep me signed in
            </label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="button button--primary auth-submit"
            disabled={submitting}
          >
            {submitting ? "Signing in..." : "Sign in"} <ArrowRight size={15} />
          </button>
        </form>
        <div className="auth-divider">
          <span>or continue with</span>
        </div>
        <button className="social-auth">
          G <span>Continue with Google</span>
        </button>
        <p className="auth-switch">
          New around here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}