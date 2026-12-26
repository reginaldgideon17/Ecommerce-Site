import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function SiteLayout() {
  const { pathname } = useLocation();
  const cleanLayout = ["/checkout", "/order-success"].includes(pathname);
  return (
    <div className="app-shell">
      {!cleanLayout && <Header />}
      <main
        className={
          cleanLayout ? "main-content main-content--checkout" : "main-content"
        }
      >
        <Outlet />
      </main>
      {!cleanLayout && <Footer />}
    </div>
  );
}
