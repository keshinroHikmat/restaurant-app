import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import SearchBar from "../components/SearchBar/SearchBar";
import FoodGrid from "../components/FoodGrid/FoodGrid";
import Banner from "../components/Banner/Banner";
import Footer from "../components/Footer";
import Cart from "../components/Cart/Cart";

import foods from "../data/foods";

function Home() {
  const [category, setCategory] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const [cart, setCart] =
    useState([]);

  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  const filteredFoods = foods.filter(
    (food) =>
      (category === "All" ||
        food.category === category) &&
      food.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <Hero />

<Banner />

{/* <Categories setCategory={setCategory} /> */}

      <Categories
        setCategory={setCategory}
      />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <FoodGrid
        foods={filteredFoods}
        addToCart={addToCart}
      />

      <Footer />
      <Cart />
    </>
  );
}

export default Home;