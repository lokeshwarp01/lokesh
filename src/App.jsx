import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
import Card from "./components/Card";
import anu from "./assets/anu.jpg";

const App = () => {
  const props = {
    a: {
      title: "Lokeshwar",
      description: "MERN DEVELOPER",
      image: anu,
    },
    b: {
      title: "Anurag",
      description: "MERN DEVELOPER",
      image: anu,
    },
    c: {
      title: "anupama",
      description: "MERN DEVELOPER",
      image: anu,
    },
  };
  return (
    <div>
      <Header />
      <div className="flex">
        {Object.entries(props).map(([key, value]) => (
          <Card key={key} {...value} />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default App;
