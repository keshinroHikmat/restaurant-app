import "./Checkout.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { usePaystackPayment } from "react-paystack";

function Checkout() {
  const { cart, setCart, total } = useCart();
  const navigate = useNavigate();

  const config = {
    reference: new Date().getTime().toString(),
    email: "customer@email.com",
    amount: total * 100,
    publicKey: "pk_test_e635ade2d5fb5c4177c98345e6091699bf312c55",
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = () => {
    setCart([]);
    navigate("/success");
  };

  const onClose = () => {
    alert("Payment cancelled");
  };

  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    initializePayment(onSuccess, onClose);
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-form">
          <h2>Delivery Details</h2>

          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Phone Number" />
          <input type="email" placeholder="Email Address" />
          <input type="text" placeholder="Delivery Address" />

          <textarea placeholder="Additional Notes (optional)" />

          <button
            className="place-order"
            onClick={handlePayment}
          >
            Pay & Place Order
          </button>
        </div>

        <div className="checkout-summary">
          <h2>Your Order</h2>

          <div className="items">
            {cart.map((item) => (
              <div key={item.id} className="summary-item">
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <p>{item.name}</p>
                  <small>Qty: {item.qty}</small>
                </div>

                <span>
                  ₦{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>

          <div className="total-box">
            <h3>Total</h3>
            <h2>₦{total}</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Checkout;