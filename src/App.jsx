// import heroImg from './assets/hero.png'
import { useState } from "react";
import GameBody from "./Components/GameBody";
import Header from "./Components/Header";
import ScoresContext from "./Context/Scores&BestContext";
import "./index.css";
import Footer from "./Components/Footer";

function App() {
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    const savedBest = localStorage.getItem("bestScore");
    return savedBest ? parseInt(savedBest, 10) : 0;
  });
  return (
    <>
      <ScoresContext.Provider value={{ score, setScore, best, setBest }}>
        <div className="max-w-3xl mx-auto">
          <Header />
          <GameBody />
          <Footer />
        </div>
      </ScoresContext.Provider>
    </>
  );
}

export default App;
