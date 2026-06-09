import "./FoodCard.css";
import { useCart } from "../../context/CartContext";

function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />

      <div className="food-info">
        <h3>{food.name}</h3>
        <p>₦{food.price}</p>

        <button onClick={() => addToCart(food)}>
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;