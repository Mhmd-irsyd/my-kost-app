import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Prediction from "./pages/Prediction";
import History from "./pages/History";
import About from "./pages/About";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="min-h-screen bg-gray-100">
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/prediction" element={<Prediction />} />
    <Route path="/history" element={<History />} />
    <Route path="/about" element={<About />} />
  </Routes>
</main>
      <Footer />
    </Router>
  );
}

export default App;
