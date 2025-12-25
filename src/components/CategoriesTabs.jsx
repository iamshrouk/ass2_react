import { useEffect, useState } from "react";

export default function CategoriesTabs({ setMeals }) {
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState("All");

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(res => res.json())
      .then(data => setCategories(data.categories));
  }, []);

  const getMealsByCategory = (cat) => {
    setActive(cat);
    if (cat === "All") {
      fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
        .then(res => res.json())
        .then(data => setMeals(data.meals || []));
    } else {
      fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`)
        .then(res => res.json())
        .then(data => setMeals(data.meals || []));
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => getMealsByCategory("All")}
        className={`px-4 py-2 rounded-full border ${
          active === "All" && "bg-black text-white"
        }`}
      >
        All
      </button>

      {categories.map(cat => (
        <button
          key={cat.idCategory}
          onClick={() => getMealsByCategory(cat.strCategory)}
          className={`px-4 py-2 rounded-full border ${
            active === cat.strCategory && "bg-black text-white"
          }`}
        >
          {cat.strCategory}
        </button>
      ))}
    </div>
  );
}
