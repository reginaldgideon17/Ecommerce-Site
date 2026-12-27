import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { formatPrice } from '../../data/products.js';
import { fetchProduct } from '../../api/client.js';
import useProducts from '../../hooks/useProducts.js';
import { useStore } from '../../store/StoreContext.jsx';
import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import ProductGrid from '../../components/ProductGrid.jsx';
import SectionHeading from '../../components/SectionHeading.jsx';
import './ProductPage.css';

export default function ProductPage() {
  const { productId } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const { products } = useProducts();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);
    setQuantity(1);
    setAdded(false);
    setActiveImage(0);

    fetchProduct(productId)
      .then((data) => {
        if (!ignore) setProduct(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [productId]);

  if (loading) {
    return <p className="wrap">Loading product...</p>;
  }

  if (error || !product) {
    return (
      <div className="wrap">
        <p>We could not find that product.</p>
        <Link to="/shop">Back to the shop</Link>
      </div>
    );
  }

  const saved = wishlist.some((item) => item.id === product.id);
  const related = products.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="product-page">
      <div className="wrap product-breadcrumb">
        <Breadcrumbs
          items={[
            { label: 'Shop', to: '/shop' },
            {
              label: product.category,
              to: `/category/${product.category.toLowerCase()}`,
            },
            { label: product.name },
          ]}
        />
      </div>

      <section className="wrap product-detail">
        <div className="product-gallery">
          <div className="product-thumbnails">
            {[0, 1, 2].map((n) => (
              <button
                key={n}
                onClick={() => setActiveImage(n)}
                className={activeImage === n ? 'active' : ''}
              >
                <img src={product.image} alt={`${product.name} view ${n + 1}`} />
              </button>
            ))}
          </div>

          <div className="product-main-image">
            <span className="product-badge">
              {product.badge || 'Thoughtfully picked'}
            </span>
            <button
              className={`product-detail-heart ${saved ? 'is-saved' : ''}`}
              onClick={() => toggleWishlist(product)}
              aria-label="Add to wishlist"
            >
              <Heart fill={saved ? 'currentColor' : 'none'} />
            </button>
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        <div className="product-detail-copy">
          <span className="product-brand">
            {product.brand} <span>·</span> {product.category}
          </span>
          <h1>{product.name}</h1>

          <div className="product-review-line">
            <span className="rating">
              <Star size={14} fill="currentColor" /> {product.rating}
            </span>
            <a href="#reviews">{product.reviews} reviews</a>
            <span className="review-separator" />
            <span>
              <Check size={13} /> In stock
            </span>
          </div>

          <div className="product-detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
            {product.oldPrice && (
              <span>Save {formatPrice(product.oldPrice - product.price)}</span>
            )}
          </div>

          <p className="product-detail-description">{product.description}</p>

          <div className="product-option">
            <span>Color</span>
            <strong>{product.color}</strong>
            <div className="color-dots">
              <button className="selected" aria-label={product.color} />
              <button aria-label="Midnight black" />
              <button aria-label="Silver" />
            </div>
          </div>

          <div className="product-quantity-row">
            <span>Quantity</span>
            <div className="quantity-stepper">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={13} />
              </button>
            </div>
          </div>

          <div className="product-add-actions">
            <button
              className="button button--primary product-add-button"
              onClick={() => {
                addToCart(product, quantity);
                setAdded(true);
              }}
            >
              {added ? (
                <>
                  <Check size={17} /> Added to bag
                </>
              ) : (
                <>
                  <ShoppingBag size={17} /> Add to bag
                </>
              )}
            </button>
            <Link
              to="/cart"
              className="product-buy-button"
              onClick={() => !added && addToCart(product, quantity)}
            >
              Buy now <ArrowRight size={16} />
            </Link>
          </div>

          <div className="product-assurances">
            <div>
              <Truck />
              <span>
                <strong>Free shipping</strong>
                <small>On orders over $50</small>
              </span>
            </div>
            <div>
              <ShieldCheck />
              <span>
                <strong>30-day returns</strong>
                <small>Easy, stress-free returns</small>
              </span>
            </div>
          </div>

          <div className="product-detail-accordions">
            <details open>
              <summary>Why you'll love it</summary>
              <p>
                {product.description} Designed for everyday use, with the
                performance to keep up when it matters.
              </p>
            </details>
            <details>
              <summary>What's in the box</summary>
              <p>
                Your {product.name}, charging cable, quick-start guide, and a
                little peace of mind.
              </p>
            </details>
            <details>
              <summary>Shipping & returns</summary>
              <p>
                Free shipping on orders over $50. Not quite right? Send it back
                within 30 days.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="wrap product-related">
        <SectionHeading
          eyebrow="YOU MIGHT ALSO LIKE"
          title="More good finds"
          link="/shop"
        />
        <ProductGrid products={related} />
      </section>
    </div>
  );
}