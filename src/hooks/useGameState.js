import { useCallback, useState } from "react";
import { getRandomWord, isWordValid } from "@/utils/logic";
import { GAME_CONFIG } from "@/constants/game";

export function useGameState() {
  const [target, setTarget] = useState(() => getRandomWord());
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [flashType, setFlashType] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts(prev => [...prev, { id, message, type }]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const setNewTarget = useCallback(() => {
    const newWord = getRandomWord();
    setTarget(newWord);
    // Don't clear guesses - keep the roguelike history!
    setCurrentGuess("");
    showToast("Keep going!", "success");
  }, [showToast]);

  const submitGuess = useCallback(() => {
    if (currentGuess.length !== GAME_CONFIG.WORD_LENGTH) {
      setFlashType("error");
      showToast("Word must be 5 letters!", "error");
      setTimeout(() => setFlashType(null), 300);
      return false;
    }

    if (!isWordValid(currentGuess)) {
      setFlashType("error");
      showToast("Not a valid word!", "error");
      setTimeout(() => setFlashType(null), 300);
      return false;
    }

    // Add the new guess to the history
    setGuesses(prev => [currentGuess,...prev]);
    
    if (currentGuess === target) {
      // Correct guess! Increase streak and score, then get new target
      setStreak(s => s + 1);
      // Score based on how quickly you guessed (fewer guesses = higher score)
      const guessCount = guesses.length + 1;
      setScore(s => s + GAME_CONFIG.SCORE_BASE + Math.max(0, (6 - guessCount)) * GAME_CONFIG.SCORE_PER_GUESS);
      setFlashType("success");
      setTimeout(() => {
        setFlashType(null);
        setNewTarget();
      }, 300);
    } else {
      // Wrong guess - reset streak but keep playing
      setStreak(0);
      if (streak > 1) {
        setFlashType("error");
        showToast("Streak broken!", "error");
      }
      setTimeout(() => setFlashType(null), 300);
    }
    
    setCurrentGuess("");
    return true;
  }, [currentGuess, target, guesses.length, setNewTarget, showToast, streak]);

  const addLetter = useCallback((letter) => {
    if (currentGuess.length < GAME_CONFIG.WORD_LENGTH) {
      setCurrentGuess(prev => prev + letter);
    }
  }, [currentGuess.length]);

  const removeLetter = useCallback(() => {
    setCurrentGuess(prev => prev.slice(0, -1));
  }, []);

  const resetGame = useCallback(() => {
    setNewTarget();
    setGuesses([]); // Only clear guesses on manual reset
    setScore(0);
    setStreak(0);
    showToast("Game reset!", "info");
  }, [setNewTarget, showToast]);

  return {
    // State
    target,
    guesses,
    currentGuess,
    score,
    streak,
    flashType,
    toasts,
    
    // Actions
    submitGuess,
    addLetter,
    removeLetter,
    resetGame,
    showToast,
    removeToast,
    
    // Constants
    config: GAME_CONFIG,
  };
}
