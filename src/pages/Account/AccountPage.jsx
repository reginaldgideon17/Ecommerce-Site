import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Package, Settings, UserRound } from "lucide-react";
import "./AccountPage.css";
import { useAuth } from "../../store/AuthContext.jsx";

export default function AccountPage() {
  const { user } = useAuth();
const firstName = user.name.split(" ")[0];
  return (
    <div className="account-page wrap">
      <div className="account-welcome">
        <div className="account-avatar">{firstName[0].toUpperCase()}</div>
        <div>
          <span className="eyebrow">YOUR NOVA MARKET ACCOUNT</span>
          <h1>Good to see you, {firstName.toUpperCase()}.</h1>
          <p>Here's your little corner of Nova Market.</p>
        </div>
        <Link to="/account" className="account-edit">
          <Settings size={14} /> Edit profile
        </Link>
      </div>
      <div className="account-dashboard">
        <aside className="account-nav">
          <Link className="active" to="/account">
            <UserRound /> Account overview
          </Link>
          <Link to="/orders">
            <Package /> My orders
          </Link>
          <Link to="/account#addresses">
            <MapPin /> Addresses
          </Link>
          <Link to="/account#details">
            <Settings /> Account details
          </Link>
        </aside>
        <div className="account-main">
          <div className="account-card account-latest-order">
            <div className="account-card-heading">
              <div>
                <span className="eyebrow">YOUR LATEST ORDER</span>
                <h2>A little something is on its way.</h2>
              </div>
              <span className="account-order-status">IN TRANSIT</span>
            </div>
            <div className="account-order-info">
              <div>
                <small>ORDER NUMBER</small>
                <strong>#TN-284619</strong>
              </div>
              <div>
                <small>ORDER DATE</small>
                <strong>December 12, 2025</strong>
              </div>
              <div>
                <small>ESTIMATED DELIVERY</small>
                <strong>December 16, 2025</strong>
              </div>
            </div>
            <Link className="text-link" to="/track-order">
              Track this order <ArrowRight size={15} />
            </Link>
          </div>
          <div className="account-shortcuts">
            <Link to="/orders">
              <Package />
              <strong>Order history</strong>
              <small>All the good stuff, in one place.</small>
              <ArrowRight />
            </Link>
            <Link to="/account#addresses">
              <MapPin />
              <strong>Saved addresses</strong>
              <small>Make checkout a little quicker.</small>
              <ArrowRight />
            </Link>
            <Link to="/account#details">
              <UserRound />
              <strong>Your details</strong>
              <small>Keep your info up to date.</small>
              <ArrowRight />
            </Link>
          </div>
          <div className="account-card account-help">
            <div>
              <span className="eyebrow">NEED A HAND?</span>
              <h2>Real humans. Real help.</h2>
              <p>
                Our team is here to make things easy, every step of the way.
              </p>
            </div>
            <Link className="button button--primary" to="/contact">
              Talk to us <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
