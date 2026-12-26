import PageHero from "../../components/PageHero.jsx";
import "./PrivacyPage.css";

export default function PrivacyPage() {
  return (
    <div className="policy-page">
      <PageHero
        title="Your privacy matters."
        description="The short, human version of how we look after your information."
        compact
      />
      <article className="wrap policy-content">
        <p className="policy-updated">Last updated: December 2025</p>
        <p>
          At Nova Market, we believe your information belongs to you. This page
          explains the information we collect when you shop with us, why we use
          it, and the choices you have.
        </p>
        <h2>Information you share with us</h2>
        <p>
          When you place an order, create an account, or contact our team, you
          may share details such as your name, email address, shipping address,
          and payment information. Payment details are handled by our payment
          providers; we do not store full card numbers.
        </p>
        <h2>How we use it</h2>
        <p>
          We use your information to process orders, provide support, send
          important updates about your purchases, and improve your experience.
          We only send marketing emails if you choose to receive them, and you
          can unsubscribe at any time.
        </p>
        <h2>Cookies and analytics</h2>
        <p>
          Our website may use essential cookies to keep shopping features
          working and anonymous analytics to understand what is useful. You can
          control cookies in your browser settings.
        </p>
        <h2>Sharing and security</h2>
        <p>
          We share only what is needed with trusted service providers who help
          us operate our store, deliver orders, and process payments. We use
          reasonable safeguards to protect your information and do not sell
          personal data.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask to access, update, or delete your account information, or
          change your communication preferences, by contacting our team.
        </p>
        <p>
          Questions about this policy?{" "}
          <a href="mailto:privacy@novamarket.shop">Send our team a note.</a>
        </p>
      </article>
    </div>
  );
}
