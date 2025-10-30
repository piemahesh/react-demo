import React from "react";
import Navbar from "../components/Navbar";
import { Header } from "../components/Header";
import Counter from "../components/Counter";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header title={"Home"} />
      <Counter />
    </div>
  );
};

export default Home;
