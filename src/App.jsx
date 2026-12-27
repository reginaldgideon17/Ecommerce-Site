import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SiteLayout from "./components/SiteLayout.jsx";
import HomePage from "./pages/Home/HomePage.jsx";
import ShopPage from "./pages/Shop/ShopPage.jsx";
import ProductPage from "./pages/Product/ProductPage.jsx";
import CategoryPage from "./pages/Category/CategoryPage.jsx";
import DealsPage from "./pages/Deals/DealsPage.jsx";
import AboutPage from "./pages/About/AboutPage.jsx";
import ContactPage from "./pages/Contact/ContactPage.jsx";
import LoginPage from "./pages/Login/LoginPage.jsx";
import RegisterPage from "./pages/Register/RegisterPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPassword/ForgotPasswordPage.jsx";
import CartPage from "./pages/Cart/CartPage.jsx";
import CheckoutPage from "./pages/Checkout/CheckoutPage.jsx";
import OrderSuccessPage from "./pages/OrderSuccess/OrderSuccessPage.jsx";
import TrackOrderPage from "./pages/TrackOrder/TrackOrderPage.jsx";
import WishlistPage from "./pages/Wishlist/WishlistPage.jsx";
import AccountPage from "./pages/Account/AccountPage.jsx";
import OrdersPage from "./pages/Orders/OrdersPage.jsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.jsx";
import HelpPage from "./pages/Help/HelpPage.jsx";
import ShippingReturnsPage from "./pages/ShippingReturns/ShippingReturnsPage.jsx";
import PrivacyPage from "./pages/Privacy/PrivacyPage.jsx";
import TermsPage from "./pages/Terms/TermsPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:productId" element={<ProductPage />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      <Route element={<ProtectedRoute />}>
  <Route path="/account" element={<AccountPage />} />
  <Route path="/orders" element={<OrdersPage />} />
  <Route path="/checkout" element={<CheckoutPage />} />
</Route>
      </Routes>

     
       
    </>
  );
}
