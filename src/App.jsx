import Navbar from "./components/Navbar";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Placement from "./pages/Placement";
import Career from "./pages/Career";
import { useEffect } from "react";

export function getTenant() {
  const host = window.location.hostname; // tenant1.localhost

  const sub = host.split(".")[0]; // tenant1

  return sub || "default";
}

// normal export (object)
export default function App() {
  useEffect(() => {
    console.log(getTenant());
  }, []);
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
