import { useState } from "react";
import {
  Search,
  Check,
  Circle,
  MapPin,
  PackageCheck,
  Truck,
} from "lucide-react";
import PageHero from "../../components/PageHero.jsx";
import "./TrackOrderPage.css";

const milestones = [
  { label: "Order placed", detail: "Dec 12, 2025 · 9:42 AM", icon: Check },
  {
    label: "Getting it ready",
    detail: "Dec 12, 2025 · 2:16 PM",
    icon: PackageCheck,
  },
  { label: "On its way", detail: "Dec 13, 2025 · 8:05 AM", icon: Truck },
  { label: "Out for delivery", detail: "Coming up next", icon: Circle },
  { label: "Delivered", detail: "Your front door, soon", icon: Circle },
];
export default function TrackOrderPage() {
  const [searched, setSearched] = useState(false);
  return (
    <div className="track-page">
      <PageHero
        title="It's on its way."
        description="A little something to look forward to. Let's find your order."
      />
      <div className="wrap track-content">
        <form
          className="track-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSearched(true);
          }}
        >
          <label>
            ORDER NUMBER
            <input required placeholder="e.g. TN-284619" />
          </label>
          <label>
            EMAIL ADDRESS
            <input
              required
              type="email"
              placeholder="The email used at checkout"
            />
          </label>
          <button className="button button--primary">
            <Search size={15} /> Find my order
          </button>
        </form>
        {searched && (
          <div className="tracking-result">
            <div className="tracking-result-head">
              <div>
                <span className="eyebrow">ORDER TN-284619</span>
                <h2>It's making its way to you.</h2>
              </div>
              <span className="tracking-status">IN TRANSIT</span>
            </div>
            <div className="tracking-meta">
              <span>
                <strong>Estimated delivery</strong>Tuesday, December 16
              </span>
              <span>
                <strong>Shipping to</strong>123 Rue des Fleurs, Algiers
              </span>
              <span>
                <strong>Carrier</strong>Nova Express · #NX4481092
              </span>
            </div>
            <div className="tracking-timeline">
              {milestones.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    className={`tracking-milestone ${index < 3 ? "done" : ""} ${index === 2 ? "current" : ""}`}
                    key={item.label}
                  >
                    <span className="tracking-node">
                      <Icon size={14} />
                    </span>
                    <div>
                      <strong>{item.label}</strong>
                      <small>{item.detail}</small>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="tracking-map">
              <span className="map-road road-one" />
              <span className="map-road road-two" />
              <span className="map-road road-three" />
              <span className="map-pin">
                <MapPin />
              </span>
              <span className="map-truck">
                <Truck />
              </span>
              <small>On the move. Almost there.</small>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
