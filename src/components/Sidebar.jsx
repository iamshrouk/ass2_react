export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-white shadow-lg p-6 sticky top-0">
      <h1 className="text-3xl font-bold text-orange-500 mb-10">Recipe</h1>

      <div className="space-y-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-orange-400 text-white cursor-pointer">
          🍽 Meals
        </div>

        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 cursor-pointer">
          🧂 Ingredients
        </div>

        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 cursor-pointer">
          🌍 Area
        </div>
      </div>
    </div>
  );
}
