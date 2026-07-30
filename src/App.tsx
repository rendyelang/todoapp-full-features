import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import CreateTodo from "./pages/CreateTodo";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#EEEEEE] min-h-screen font-poppins flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-todo" element={<CreateTodo />} />
          </Routes>
        </Router>
      </div>
      <Footer />
    </div>
  );
}
export default App;
