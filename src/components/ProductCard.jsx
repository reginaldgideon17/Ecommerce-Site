import { Heart, Star, ShoppingBag, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../data/products.js";
import { useStore } from "../store/StoreContext.jsx";

export default function ProductCard({ product, compact = false }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const saved = wishlist.some((item) => item.id === product.id);
  return (
    <article
      className={`product-card ${compact ? "product-card--compact" : ""}`}
    >
      <div className="product-card-media">
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        <button
          className={`product-heart ${saved ? "is-saved" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
        <Link to={`/product/${product.id}`} className="product-image-link">
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <button className="quick-view" onClick={() => addToCart(product)}>
          <ShoppingBag size={15} /> Quick add
        </button>
      </div>
      <div className="product-card-info">
        <div className="product-meta">
          <span>{product.brand}</span>
          <span className="rating">
            <Star size={12} fill="currentColor" /> {product.rating}{" "}
            <small>({product.reviews})</small>
          </span>
        </div>
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <p className="product-color">{product.color}</p>
        <div className="product-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          <Link
            to={`/product/${product.id}`}
            aria-label={`View ${product.name}`}
          >
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}
