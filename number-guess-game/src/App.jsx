import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function App() {
  const [number, setNumber] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Start Guessing...");
  const [attempts, setAttempts] = useState(0);
  const [bestScore, setBestScore] = useState(
    localStorage.getItem("bestScore") || 0
  );
  const [won, setWon] = useState(false);

  // Generate random number
  const generateNumber = () => {
    return Math.floor(Math.random() * 100) + 1;
  };

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setNumber(generateNumber());
    setGuess("");
    setMessage("Start Guessing...");
    setAttempts(0);
    setWon(false);
  };

  const checkGuess = () => {
    const num = Number(guess);
    if (!num) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (num > number) {
      setMessage("📈 Too High!");
    } else if (num < number) {
      setMessage("📉 Too Low!");
    } else {
      setMessage("🎉 Correct! You Won!");
      setWon(true);

      // Best score logic
      if (!bestScore || newAttempts < bestScore) {
        localStorage.setItem("bestScore", newAttempts);
        setBestScore(newAttempts);
      }
    }

    setGuess("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">

      {won && <Confetti />}

      {/* Title */}
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="text-4xl font-bold mb-6 text-cyan-400"
      >
        🎮 Number Guess Game
      </motion.h1>

      {/* Game Box */}
      <div className="bg-white/10 p-6 rounded-2xl shadow-lg w-full max-w-md backdrop-blur-md">

        {/* Input */}
        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          className="w-full p-4 rounded-xl text-center text-cyan-300 bg-black/40 border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-gray-400"
          placeholder="Enter number (1-100)"
        />

        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={checkGuess}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-lg font-bold shadow-lg transition"
          >
            Guess
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={resetGame}
            className="w-full bg-red-500 hover:bg-red-600 p-3 rounded-lg font-bold"
          >
            Restart
          </motion.button>
        </div>

        {/* Message */}
        <motion.div
          key={message}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-5 text-xl"
        >
          {message}
        </motion.div>

        {/* Stats */}
        <div className="mt-4 text-sm text-gray-300">
          Attempts: {attempts}
        </div>

        <div className="text-sm text-gray-300">
          Best Score: {bestScore || "N/A"}
        </div>

        {/* Win UI */}
        {won && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mt-5 text-center"
          >
            <h2 className="text-green-400 text-2xl font-bold">
              🏆 You Won in {attempts} attempts!
            </h2>
          </motion.div>
        )}
      </div>
    </div>
  );
}