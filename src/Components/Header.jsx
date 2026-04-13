import { useContext } from "react";
import ScoresContext from "../Context/Scores&BestContext";

const Header = () => {
  const { score, best } = useContext(ScoresContext);
  return (
    <div>
      <header className="flex items-center justify-between p-6">
        <h1 className="font-bold text-7xl text-emerald-900">2048</h1>
        <div className="flex items-center gap-4">
          <div className="bg-emerald-700 p-3 text-center w-20 h-20 rounded-xl text-teal-50 shadow-xl">
            <p className="font-light text-sm">Score</p>
            <p className="font-bold text-2xl">{score}</p>
          </div>
          <div className="bg-emerald-700 p-3 text-center w-20 h-20 rounded-xl text-teal-50 shadow-xl">
            <p className="font-light text-sm">Best</p>
            <p className="font-bold text-2xl">{best}</p>
          </div>
        </div>
      </header>
      <footer className="flex items-center justify-between mb-3">
        <p className="text-emerald-900 font-medium">
          Join the numbers and get to the <span>2048 tile!</span>
        </p>
        <button
          className="bg-teal-600 text-center w-40 h-10 rounded-lg text-amber-50 cursor-pointer transition-all duration-200 hover:opacity-90 font-medium"
          onClick={() => window.location.reload()}
        >
          New Game
        </button>
      </footer>
    </div>
  );
};

export default Header;
