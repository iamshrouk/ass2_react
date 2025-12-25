import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MealDetails from "./pages/MealDetails";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fdf7ef]">
      <div className="flex flex-1">
        <div className="w-64 hidden lg:block">
          <Sidebar />
        </div>

        <div className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/meal/:id" element={<MealDetails />} />
          </Routes>
        </div>
      </div>

      
      <Footer />
    </div>
  );
}
