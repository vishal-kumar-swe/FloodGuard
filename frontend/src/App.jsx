import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Predict from "./pages/Predict";
import Trends from "./pages/Trends";
import About from "./pages/About";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/predict" element={<Predict />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}
