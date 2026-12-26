import { Link } from "react-router-dom";
import { ArrowRight, Package } from "lucide-react";
import "./OrdersPage.css";

const orders = [
  {
    id: "TN-284619",
    date: "Dec 12, 2025",
    total: "$1,198.00",
    status: "In transit",
    item: "iPhone 16 Pro · Desert Titanium",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=250&q=80",
  },
  {
    id: "TN-201843",
    date: "Oct 28, 2025",
    total: "$349.00",
    status: "Delivered",
    item: "Studio Pro Wireless · Navy",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=250&q=80",
  },
];
export default function OrdersPage() {
  return (
    <div className="orders-page wrap">
      <div className="orders-title">
        <span className="eyebrow">YOUR TECH, THROUGH THE YEARS</span>
        <h1>Order history.</h1>
        <p>Every good thing you've taken home.</p>
      </div>
      <div className="orders-list">
        {orders.map((order) => (
          <article className="order-card" key={order.id}>
            <div className="order-card-top">
              <div>
                <span>ORDER</span>
                <strong>#{order.id}</strong>
              </div>
              <div>
                <span>PLACED</span>
                <strong>{order.date}</strong>
              </div>
              <div>
                <span>TOTAL</span>
                <strong>{order.total}</strong>
              </div>
              <span
                className={`order-status ${order.status === "Delivered" ? "delivered" : ""}`}
              >
                {order.status}
              </span>
            </div>
            <div className="order-card-bottom">
              <div className="order-item-info">
                <img src={order.image} alt="" />
                <span>{order.item}</span>
              </div>
              <Link
                to={order.status === "Delivered" ? "/shop" : "/track-order"}
              >
                {order.status === "Delivered" ? "Shop again" : "Track order"}{" "}
                <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="orders-support">
        <span>
          <Package />
        </span>
        <div>
          <strong>Looking for something older?</strong>
          <small>Need a hand finding an order? We're happy to help.</small>
        </div>
        <Link to="/contact">
          Get support <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
