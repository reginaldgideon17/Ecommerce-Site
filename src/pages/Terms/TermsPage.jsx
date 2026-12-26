import PageHero from "../../components/PageHero.jsx";
import "./TermsPage.css";

export default function TermsPage() {
  return (
    <div className="policy-page">
      <PageHero
        title="The sensible stuff."
        description="A few terms to keep our shopping relationship clear and friendly."
        compact
      />
      <article className="wrap policy-content">
        <p className="policy-updated">Last updated: December 2025</p>
        <p>
          These terms apply when you visit or shop at Nova Market. By using the
          website, you agree to these terms. If something here is unclear,
          please get in touch before placing an order.
        </p>
        <h2>Shopping with us</h2>
        <p>
          Product descriptions, images, availability, and prices are provided as
          accurately as we can. Availability and prices may change. An order
          confirmation acknowledges your request; we'll notify you if an item
          cannot be fulfilled.
        </p>
        <h2>Payment and delivery</h2>
        <p>
          Payment is collected through the options shown at checkout. Delivery
          dates are estimates, and shipping and return details are described on
          our <a href="/shipping-returns">Shipping & Returns page</a>.
        </p>
        <h2>Accounts and site use</h2>
        <p>
          Please keep your account details accurate and your sign-in information
          private. Use the site lawfully and do not interfere with its operation
          or other customers' experience.
        </p>
        <h2>Product information and availability</h2>
        <p>
          Product images are illustrative and colors can appear differently on
          different screens. Manufacturer warranties and included accessories
          may vary by product; refer to the product listing for current details.
        </p>
        <h2>Questions</h2>
        <p>
          These terms do not limit any consumer rights that apply where you
          live. For help,{" "}
          <a href="mailto:hello@novamarket.shop">contact our team</a>.
        </p>
      </article>
    </div>
  );
}
