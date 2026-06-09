import FoodCard from "../FoodCard/FoodCard";
import "./FoodGrid.css";

function FoodGrid({ foods, addToCart }) {
  return (
    <section className="food-grid">
      {foods.map((food) => (
        <FoodCard
          key={food.id}
          food={food}
          addToCart={addToCart}
        />
      ))}
    </section>
  );
}

export default FoodGrid;