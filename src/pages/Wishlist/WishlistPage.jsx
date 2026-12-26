import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "../../store/StoreContext.jsx";
import ProductGrid from "../../components/ProductGrid.jsx";
import SectionHeading from "../../components/SectionHeading.jsx";
import { products } from "../../data/products.js";
import "./WishlistPage.css";

export default function WishlistPage() {
  const { wishlist } = useStore();
  return (
    <div className="wishlist-page wrap">
      <div className="wishlist-title">
        <span className="eyebrow">YOUR LITTLE BLACK BOOK</span>
        <h1>
          Saved for later<span> ({wishlist.length})</span>
        </h1>
        <p>All the things you loved enough to come back for.</p>
      </div>
      {wishlist.length ? (
        <ProductGrid products={wishlist} />
      ) : (
        <div className="wishlist-empty">
          <span>
            <Heart />
          </span>
          <h2>Nothing saved just yet.</h2>
          <p>
            Tap the little heart on anything you love. We'll keep it safe right
            here.
          </p>
          <Link className="button button--primary" to="/shop">
            <ShoppingBag size={15} /> Find something lovely
          </Link>
        </div>
      )}{" "}
      <div className="wishlist-recommend">
        <SectionHeading
          eyebrow="A FEW IDEAS"
          title="Popular right now"
          link="/shop"
        />
        <ProductGrid products={products.slice(0, 4)} />
      </div>
    </div>
  );
}
