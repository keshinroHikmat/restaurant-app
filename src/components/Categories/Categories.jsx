import "./Categories.css";

function Categories({ setCategory }) {
  const categories = [
    "All",
    "Pasta",
    "Soup",
    "Swallow",
    "Rice",
    "Drinks",
  ];

  return (
    <section className="categories">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setCategory(category)}
        >
          {category}
        </button>
      ))}
    </section>
  );
}

export default Categories;