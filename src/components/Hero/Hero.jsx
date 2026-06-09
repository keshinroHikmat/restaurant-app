import "./Hero.css";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      <motion.div
  className="hero-content"
  initial={{ opacity: 0, x: -80 }}
  animate={{ opacity: 1, x: 0 }}
>
        <h1>
          Delicious Meals
          Delivered Fast
        </h1>

        <p>
          Order your favorite pasta,
          soup and swallow meals.
        </p>

        <button>
          Order Now
        </button>
      </motion.div>

      <motion.img
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        alt=""
      />
    </section>
  );
}

export default Hero;