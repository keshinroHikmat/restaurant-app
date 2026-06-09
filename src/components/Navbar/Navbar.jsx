import "./Navbar.css";
import { useCart } from "../../context/CartContext";

function Navbar() {
  const { cart, setIsOpen } = useCart();

  return (
    <nav className="navbar">
      <h2>Foodie</h2>

      <ul>
        <li>Home</li>
        <li>Menu</li>

        <li
          className="cart-icon"
          onClick={() => setIsOpen(true)}
        >
          🛒 {cart.length}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;