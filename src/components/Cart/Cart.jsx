import "./Cart.css";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cart,
    isOpen,
    setIsOpen,
    increaseQty,
    decreaseQty,
    total,
  } = useCart();

  const navigate = useNavigate();

  return (
    <div className={`cart ${isOpen ? "open" : ""}`}>
      
      {/* HEADER */}
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button onClick={() => setIsOpen(false)}>
          ✖
        </button>
      </div>

      {/* CART ITEMS */}
      {cart.length === 0 ? (
        <p className="empty">Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">
            
            <img src={item.image} alt={item.name} />

            <div className="item-info">
              <h4>{item.name}</h4>
              <p>₦{item.price * item.qty}</p>

              <div className="qty">
                <button onClick={() => decreaseQty(item.id)}>
                  -
                </button>

                <span>{item.qty}</span>

                <button onClick={() => increaseQty(item.id)}>
                  +
                </button>
              </div>
            </div>

          </div>
        ))
      )}

      {/* FOOTER */}
      <div className="cart-footer">
        <h3>Total: ₦{total}</h3>

        <button
          className="checkout"
          onClick={() => navigate("/checkout")}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;