import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  return (
    <div className="not-found-page wrap">
      <span className="not-found-number">
        4<span>0</span>4
      </span>
      <span className="eyebrow">WELL, THIS IS AWKWARD</span>
      <h1>This page took a wrong turn.</h1>
      <p>
        The link might be old, or the page may have moved on. Let's get you
        somewhere good.
      </p>
      <div>
        <Link className="button button--primary" to="/">
          Back home <ArrowLeft size={15} />
        </Link>
        <Link className="text-link" to="/shop">
          Explore the shop <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
