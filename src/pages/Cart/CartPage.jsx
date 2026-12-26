import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useStore } from "../../store/StoreContext.jsx";
import { formatPrice } from "../../data/products.js";
import SectionHeading from "../../components/SectionHeading.jsx";
import ProductGrid from "../../components/ProductGrid.jsx";
import { products } from "../../data/products.js";
import "./CartPage.css";

export default function CartPage() {
  const { cart, updateQuantity, cartTotal } = useStore();
  const shipping = cartTotal >= 50 || cartTotal === 0 ? 0 : 8.95;
  return (
    <div className="cart-page wrap">
      <div className="cart-heading">
        <div>
          <span className="eyebrow">YOUR LITTLE CORNER OF TECH</span>
          <h1>
            Your bag{" "}
            <span>({cart.reduce((n, item) => n + item.quantity, 0)})</span>
          </h1>
        </div>
        <Link to="/shop" className="text-link">
          <ArrowLeft size={15} /> Keep exploring
        </Link>
      </div>
      {!cart.length ? (
        <div className="cart-empty">
          <span className="cart-empty-icon">
            <ShoppingBag />
          </span>
          <h2>Nothing in your bag. Yet.</h2>
          <p>There are some very good things waiting to meet you.</p>
          <Link className="button button--primary" to="/shop">
            Explore the shop <ArrowRight size={16} />
          </Link>
          <div className="cart-empty-picks">
            <SectionHeading
              eyebrow="A FEW CROWD FAVORITES"
              title="A good place to start"
            />
            <ProductGrid products={products.slice(0, 4)} />
          </div>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-items-heading">
              <span>Product</span>
              <span>Quantity</span>
              <span>Subtotal</span>
            </div>
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-details">
                  <span>{item.brand}</span>
                  <Link to={`/product/${item.id}`}>{item.name}</Link>
                  <small>{item.color}</small>
                  <strong>{formatPrice(item.price)}</strong>
                  <button
                    className="cart-remove-mobile"
                    onClick={() => updateQuantity(item.id, 0)}
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                </div>
                <div className="quantity-stepper cart-quantity">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus size={13} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    aria-label="Increase quantity"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus size={13} />
                  </button>
                </div>
                <strong className="cart-line-total">
                  {formatPrice(item.price * item.quantity)}
                </strong>
                <button
                  className="cart-remove"
                  onClick={() => updateQuantity(item.id, 0)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={15} />
                </button>
              </article>
            ))}
            <div className="cart-shipping-note">
              <span>✦</span> You qualify for free shipping. Nice one!
            </div>
          </div>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="summary-promo">
              <input placeholder="Promo code" />
              <button>Apply</button>
            </div>
            <div className="summary-row summary-total">
              <strong>Total</strong>
              <strong>{formatPrice(cartTotal + shipping)}</strong>
            </div>
            <Link
              className="button button--primary checkout-link"
              to="/checkout"
            >
              Continue to checkout <ArrowRight size={16} />
            </Link>
            <p className="cart-secure">
              <LockKeyhole size={13} /> Secure checkout. Your info stays yours.
            </p>
            <div className="cart-payment-methods">
              <span>VISA</span>
              <span>Mastercard</span>
              <span>PayPal</span>
              <span>Apple Pay</span>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
