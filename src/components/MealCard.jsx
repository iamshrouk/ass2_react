import { Link } from "react-router-dom";

export default function MealCard({ meal }) {
  return (
    <div className="relative bg-white rounded-3xl shadow-lg pt-20 pb-6 px-4 text-center">
      
      {/* Image */}
      <img
        src={meal.strMealThumb}
        className="w-32 h-32 rounded-full object-cover absolute -top-16 left-1/2 -translate-x-1/2 border-4 border-white"
      />

      <h3 className="font-bold text-lg mt-2">
        {meal.strMeal}
      </h3>

      {meal.strArea && (
        <p className="text-green-600 text-sm mt-1">
          🌍 {meal.strArea}
        </p>
      )}

      <Link
        to={`/meal/${meal.idMeal}`}
        className="inline-block mt-4 bg-green-500 text-white px-6 py-2 rounded-full"
      >
        View Recipe
      </Link>
    </div>
  );
}
