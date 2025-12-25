import { useEffect, useState } from "react";
import CategoriesTabs from "../components/CategoriesTabs";
import MealCard from "../components/MealCard";
import Sidebar from "../components/Sidebar";



export default function Home() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then(res => res.json())
      .then(data => {
        setMeals(data.meals || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex bg-[#fdf7ef] min-h-screen">
      
  


      {/* Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-orange-500 mb-6">
          Learn, Cook, Eat Your Food
        </h1>

        <CategoriesTabs setMeals={setMeals} />

        {loading ? (
          <p>Loading...</p>
        ) : (
       <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                gap-x-6 gap-y-24 mt-20">

  {meals.map(meal => (
    <MealCard key={meal.idMeal} meal={meal} />
  ))}
</div>

        )}
      </div>
    </div>
  );
}
