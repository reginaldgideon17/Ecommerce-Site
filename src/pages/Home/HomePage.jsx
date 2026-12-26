import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Headphones,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { products, brands, categories } from "../../data/products.js";
import ProductGrid from "../../components/ProductGrid.jsx";
import SectionHeading from "../../components/SectionHeading.jsx";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-wrap wrap">
        <div className="home-hero">
          <div className="hero-content">
            <span className="hero-kicker">
              <span /> GOOD FINDS, MADE SIMPLE
            </span>
            <h1>
              A little more
              <br />
              <span>everyday.</span>
            </h1>
            <p>
              Things for your home, your closet, your next big idea — all in one
              good place.
            </p>
            <div className="hero-actions">
              <Link className="button button--white" to="/shop">
                Explore the collection <ArrowRight size={17} />
              </Link>
              <Link className="hero-secondary" to="/category/clothing">
                Shop the new season <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="hero-social-proof">
              <div className="avatar-stack">
                <span>J</span>
                <span>M</span>
                <span>A</span>
                <span>+</span>
              </div>
              <div>
                <strong>Loved by 12,000+ happy shoppers</strong>
                <small>Thoughtful picks for every part of life</small>
              </div>
            </div>
          </div>
          <img
            className="hero-product-image"
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1050&q=90"
            alt="Friends browsing a clothing collection"
          />
          <div className="hero-product-label">
            <span>THE EVERYDAY EDIT</span>
            <strong>Good things, all around</strong>
            <small>Find your next favorite.</small>
          </div>
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="hero-pagination">
            <span className="active" />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>
      <section className="benefit-strip wrap">
        <div className="benefit-item">
          <span>
            <Box />
          </span>
          <div>
            <strong>Free shipping</strong>
            <small>On orders over $50</small>
          </div>
        </div>
        <div className="benefit-item">
          <span>
            <ShieldCheck />
          </span>
          <div>
            <strong>Secure by design</strong>
            <small>Shop with confidence</small>
          </div>
        </div>
        <div className="benefit-item">
          <span>
            <Headphones />
          </span>
          <div>
            <strong>Real human support</strong>
            <small>Here when you need us</small>
          </div>
        </div>
        <div className="benefit-item">
          <span>
            <RefreshCw />
          </span>
          <div>
            <strong>Easy 30-day returns</strong>
            <small>Changed your mind? No worries.</small>
          </div>
        </div>
      </section>
      <section className="home-section wrap category-section">
        <SectionHeading
          eyebrow="A GOOD PLACE TO START"
          title="A little bit of everything."
          description="Fresh finds for your home, closet, routine, and everywhere in between."
          link="/shop"
        />
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              className={`category-tile category-tile--${index + 1}`}
              to={`/category/${category.slug}`}
              key={category.name}
            >
              <img src={category.image} alt="" />
              <span className="category-tile-overlay" />
              <div className="category-tile-content">
                <span className="category-icon">
                  {["◉", "▰", "✳", "◒", "⌂", "✿", "✦", "◈", "↗", "◖"][index]}
                </span>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.caption}</p>
                </div>
                <span className="category-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-section featured-section">
        <div className="wrap">
          <SectionHeading
            eyebrow="THE ONES EVERYONE'S TALKING ABOUT"
            title="A few good favorites"
            description="Customer-approved, team-tested, and ready to make your day."
            link="/shop"
          />
          <ProductGrid
            products={products.filter((product) =>
              [
                "iphone-16-pro",
                "everyday-tee",
                "everyday-sneakers",
                "modular-sofa",
              ].includes(product.id),
            )}
          />
        </div>
      </section>
      <section className="promo-wrap wrap">
        <div className="promo-banner">
          <div className="promo-copy">
            <span className="eyebrow eyebrow--light">
              MAKE YOURSELF AT HOME
            </span>
            <h2>
              More comfort.
              <br />
              More you.
            </h2>
            <p>Find the pieces that make a place feel like yours.</p>
            <Link className="button button--white" to="/category/furniture">
              Shop furniture <ArrowRight size={17} />
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85"
            alt="A cozy living room sofa"
          />
          <span className="promo-handwritten">
            Your next
            <br />
            favorite place <span>↗</span>
          </span>
          <div className="promo-circle" />
        </div>
      </section>
      <section className="home-section brands-section wrap">
        <div className="brand-heading">
          <div>
            <span className="eyebrow">GOOD COMPANY</span>
            <h2>
              Thoughtful brands. <span>Everyday favorites.</span>
            </h2>
          </div>
          <Link className="text-link" to="/shop">
            Meet the makers <ArrowRight size={16} />
          </Link>
        </div>
        <div className="brand-row">
          {brands.slice(0, 6).map((brand, i) => (
            <Link
              to={`/shop?brand=${encodeURIComponent(brand)}`}
              key={brand}
              className={`brand-word brand-word--${i}`}
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>
      <section className="home-section home-deals wrap">
        <SectionHeading
          eyebrow="A LITTLE SOMETHING EXTRA"
          title="Good finds. Better prices."
          description="A few offers too good to keep to ourselves."
          link="/deals"
        />
        <div className="deal-grid">
          {products
            .filter((product) =>
              [
                "everyday-tee",
                "everyday-sneakers",
                "modular-sofa",
                "linen-bedding",
              ].includes(product.id),
            )
            .map((product, index) => (
              <Link
                to={`/product/${product.id}`}
                className={`deal-card deal-card--${index + 1}`}
                key={product.id}
              >
                <span className="deal-savings">
                  SAVE{" "}
                  {Math.round((1 - product.price / product.oldPrice) * 100)}%
                </span>
                <img src={product.image} alt={product.name} />
                <span className="deal-card-info">
                  <small>{product.brand}</small>
                  <strong>{product.name}</strong>
                  <span>
                    From ${product.price.toLocaleString()}{" "}
                    <del>${product.oldPrice.toLocaleString()}</del>
                  </span>
                </span>
                <ArrowUpRight className="deal-arrow" size={18} />
              </Link>
            ))}
        </div>
      </section>
      <section className="home-note">
        <div className="wrap home-note-inner">
          <span className="home-note-icon">
            <Sparkles />
          </span>
          <div>
            <span className="eyebrow eyebrow--light">A LITTLE MORE HUMAN</span>
            <h2>Good shopping should feel good.</h2>
            <p>
              We bring together useful, beautiful, everyday things from brands
              we believe in — and make finding the right one feel refreshingly
              simple.
            </p>
            <Link to="/about" className="text-link text-link--light">
              A little about us <ArrowRight size={16} />
            </Link>
          </div>
          <div className="home-note-decoration">
            N<span>✳</span>
          </div>
        </div>
      </section>
    </div>
  );
}
