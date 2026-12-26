import { useParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products, categories } from "../../data/products.js";
import ProductGrid from "../../components/ProductGrid.jsx";
import SectionHeading from "../../components/SectionHeading.jsx";
import PageHero from "../../components/PageHero.jsx";
import "./CategoryPage.css";

const collectionInfo = {
  smartphones: {
    title: "Find your next phone.",
    description:
      "The little computer that goes everywhere with you. Find one that feels like yours.",
    category: "Smartphones",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1400&q=85",
  },
  laptops: {
    title: "Big ideas, meet big power.",
    description: "Work, make, create, and occasionally watch one more episode.",
    category: "Laptops",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=85",
  },
  audio: {
    title: "Turn it up. Tune it out.",
    description: "For the commute, the deep work, and the kitchen dance party.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=85",
  },
  wearables: {
    title: "A little more in sync.",
    description: "Wearable tech that helps you move through your day your way.",
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1400&q=85",
  },
  tablets: {
    title: "Room for bigger thinking.",
    description: "A canvas, a studio, and everything in between.",
    category: "Tablets",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1400&q=85",
  },
};
export default function CategoryPage() {
  const { categoryName = "" } = useParams();
  const slug = categoryName.toLowerCase();
  const department = categories.find((category) => category.slug === slug);
  const info =
    collectionInfo[slug] ||
    (department
      ? {
          title: `Find your ${department.name.toLowerCase()}.`,
          description: `${department.caption}. Thoughtfully picked, easy to love, and ready for everyday life.`,
          category: department.name,
          image: department.image.replace("w=700", "w=1400"),
        }
      : {
          title: "Explore our collection.",
          description: "Thoughtful finds for every part of life.",
          category: categoryName,
          image: collectionInfo.smartphones.image,
        });
  const matching = products.filter(
    (product) => product.category.toLowerCase() === info.category.toLowerCase(),
  );
  return (
    <div className="category-page">
      <section className="category-feature wrap">
        <img src={info.image} alt="" />
        <div className="category-feature-overlay" />
        <div className="category-feature-text">
          <span className="eyebrow eyebrow--light">
            THE {info.category.toUpperCase()} EDIT
          </span>
          <h1>{info.title}</h1>
          <p>{info.description}</p>
          <a href="#collection" className="button button--white">
            Explore {info.category.toLowerCase()} <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <section className="wrap category-products" id="collection">
        <SectionHeading
          eyebrow="GOOD PICKS, ALL AROUND"
          title={`${info.category}, picked for you`}
          description={`${matching.length} good reasons to find your next favorite.`}
        />
        {matching.length ? (
          <ProductGrid products={matching} />
        ) : (
          <div className="empty-products">
            <h2>More good finds are on the way.</h2>
            <p>In the meantime, have a look at everything we carry.</p>
            <Link className="button button--primary" to="/shop">
              Browse all products <ArrowRight size={15} />
            </Link>
          </div>
        )}
        <div className="collection-note">
          <span>✦</span>
          <p>
            Need a hand deciding?{" "}
            <Link to="/contact">Our team is here to help →</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
