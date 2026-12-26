import { Link } from "react-router-dom";
import { ArrowRight, Clock3, Tag } from "lucide-react";
import PageHero from "../../components/PageHero.jsx";
import ProductGrid from "../../components/ProductGrid.jsx";
import { products } from "../../data/products.js";
import "./DealsPage.css";

export default function DealsPage() {
  const offers = products.filter((product) => product.oldPrice);
  return (
    <div className="deals-page">
      <PageHero
        eyebrow="GOOD FINDS. BETTER PRICES."
        title="A good deal looks good on you."
        description="A little something extra on the things you've been eyeing."
      />
      <section className="wrap deal-spotlight">
        <div className="deal-spotlight-copy">
          <span className="deal-live">
            <span /> LIMITED TIME
          </span>
          <h2>
            Your upgrade
            <br />
            is calling.
          </h2>
          <p>
            Save on thoughtful picks for your home, closet, routine, and
            everywhere in between.
          </p>
          <Link to="/shop" className="button button--primary">
            Shop all deals <ArrowRight size={16} />
          </Link>
          <div className="deal-timer">
            <Clock3 size={15} />
            <span>While these offers last</span>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=950&q=90"
          alt="A new-season fashion collection"
        />
        <div className="deal-discount">
          UP TO
          <br />
          <strong>30%</strong>
          <br />
          OFF
        </div>
      </section>
      <section className="wrap deals-products">
        <div className="deal-heading-row">
          <div>
            <span className="eyebrow">THE GOOD STUFF, LESS</span>
            <h2>Offers worth a look</h2>
          </div>
          <span className="deal-count">
            <Tag size={14} /> {offers.length} offers
          </span>
        </div>
        <ProductGrid products={offers} />
        <div className="deal-fineprint">
          Offers are available while supplies last. Prices and availability may
          change without notice.
        </div>
      </section>
    </div>
  );
}
