import Navbar from "./components/Navbar";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Placement from "./pages/Placement";
import Career from "./pages/Career";

// normal export (object)
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/placement" element={<Placement />} />
        <Route path="/career" element={<Career />} />
      </Routes>
    </BrowserRouter>
  );
}
