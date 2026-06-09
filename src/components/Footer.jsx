import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>Foodie</h2>
          <p>
            Delicious meals delivered fast to your doorstep.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Menu</li>
            <li>Cart</li>
            <li>Checkout</li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-links">
          <h3>Categories</h3>
          <ul>
            <li>Pasta</li>
            <li>Soup</li>
            <li>Swallow</li>
            <li>Rice</li>
            <li>Drinks</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📍 Lagos, Nigeria</p>
          <p>📞 +234 800 000 0000</p>
          <p>✉️ support@foodie.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Foodie Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;