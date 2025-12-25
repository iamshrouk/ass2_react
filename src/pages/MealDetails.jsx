import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => {
        if (!data.meals) {
          setError(true);
        } else {
          setMeal(data.meals[0]);
        }
      });
  }, [id]);

  if (error) return <p className="text-red-500">Meal not found ❌</p>;
  if (!meal) return <p>Loading...</p>;

  return (
  <div className="p-6">
   
    <h1 className="text-4xl font-bold mb-4">{meal.strMeal}</h1>

    
    <div className="flex items-start gap-6">
      
      <img src={meal.strMealThumb} className="rounded-xl w-48 h-48 object-cover" />

     
      <div className="flex-1 flex flex-row gap-4">
       
        <p className="text-lg font-semibold flex-1">
          {meal.strInstructions.split(" ").slice(0, 20).join(" ")}...
        </p>

        {/* Ingredients */}
        <div className="bg-white p-3 rounded-xl shadow max-h-48 overflow-y-auto flex-1">
          <h2 className="text-md font-bold mb-2">Ingredients</h2>
          {[...Array(20)].map((_, i) => {
            const ing = meal[`strIngredient${i + 1}`];
            const meas = meal[`strMeasure${i + 1}`];
            return (
              ing && (
                <p key={i} className="flex justify-between border-b py-1 text-sm">
                  <span>{ing}</span>
                  <span>{meas}</span>
                </p>
              )
            );
          })}
        </div>
      </div>
    </div>

    
    <div className="flex gap-4 mt-4">
      {meal.strYoutube && (
        <a
          href={meal.strYoutube}
          target="_blank"
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          YouTube
        </a>
      )}
      {meal.strSource && (
        <a
          href={meal.strSource}
          target="_blank"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Source
        </a>
      )}
    </div>
  </div>
);

}
