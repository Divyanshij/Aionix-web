import React from "react";
import { Navbar } from "./assets/component/Navbar/Navbar";
import Background from "./assets/component/Background/Background";
import "./App.css";
import HeroSection from "./assets/component/HeroSection/herosection";
import AboutSection from "./assets/component/AboutSection/AboutSection";
function App() {
  return (
    <div className="app">
      <Background/>
      <Navbar />
      <HeroSection />
      <AboutSection />
    </div>

  );
}

export default App;
