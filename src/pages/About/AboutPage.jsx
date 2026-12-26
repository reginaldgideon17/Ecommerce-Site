import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageHero from "../../components/PageHero.jsx";
import "./AboutPage.css";

export default function AboutPage() {
  return (
    <div className="about-page">
      <PageHero
        eyebrow="A LITTLE ABOUT US"
        title="Everyday shopping, made a little more thoughtful."
        description="Useful things, beautiful things, and little things that make life feel easier."
      />
      <section className="about-story wrap">
        <div className="about-story-copy">
          <span className="eyebrow">THE SHORT VERSION</span>
          <h2>
            We're here for the <span>what if.</span>
          </h2>
          <p>
            What if finding something you love was easy? What if the person
            helping you actually knew their stuff? What if shopping for a new
            pair of shoes, a sofa, or your next everyday favorite felt a little
            less like homework?
          </p>
          <p>
            That's why we started Nova Market. We're a small team of curious
            people who believe good finds should fit into your life — not the
            other way around.
          </p>
          <Link className="text-link" to="/shop">
            Find your next thing <ArrowRight size={15} />
          </Link>
        </div>
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=85"
            alt="A bright, welcoming creative workspace"
          />
          <span>Good ideas live here.</span>
        </div>
      </section>
      <section className="about-values">
        <div className="wrap">
          <div className="about-values-heading">
            <span className="eyebrow eyebrow--light">WHAT WE BELIEVE</span>
            <h2>Our kind of good.</h2>
          </div>
          <div className="values-grid">
            <article>
              <span>
                <Heart />
              </span>
              <h3>People, always.</h3>
              <p>
                Real advice from real humans. No jargon, no pressure. Just
                helpful.
              </p>
            </article>
            <article>
              <span>
                <Sparkles />
              </span>
              <h3>Thoughtfully picked.</h3>
              <p>
                We don't stock everything. We choose the things we'd recommend
                to people we like.
              </p>
            </article>
            <article>
              <span>
                <ShieldCheck />
              </span>
              <h3>Made for real life.</h3>
              <p>
                Good quality, useful details, and things you'll be glad you
                chose.
              </p>
            </article>
            <article>
              <span>
                <Lightbulb />
              </span>
              <h3>Curiosity counts.</h3>
              <p>
                We're always learning, asking questions, and finding what's
                next.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="about-cta wrap">
        <div>
          <span className="eyebrow">COME ON IN</span>
          <h2>Ready to find your next good thing?</h2>
        </div>
        <Link className="button button--primary" to="/shop">
          Explore the shop <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}
