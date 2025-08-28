import { useCallback, useState } from "react";
import { getRandomWord, isWordValid } from "@/utils/logic";
import { GAME_CONFIG } from "@/constants/game";

export function useGameState() {
  const [target, setTarget] = useState(() => getRandomWord());
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const setNewTarget = useCallback(() => {
    const newWord = getRandomWord();
    setTarget(newWord);
    // Don't clear guesses - keep the roguelike history!
    setCurrentGuess("");
  }, []);

  const submitGuess = useCallback(() => {
    if (currentGuess.length !== GAME_CONFIG.WORD_LENGTH || !isWordValid(currentGuess)) {
      return false;
    }

    // Add the new guess to the history
    setGuesses(prev => [currentGuess, ...prev].slice(0, GAME_CONFIG.MAX_HISTORY));
    
    if (currentGuess === target) {
      const newStreak = streak + 1;
      // Correct guess! Increase streak and score, then get new target
      setStreak(s => newStreak);
      // Score based on streak multiplier
      setScore(s => s + GAME_CONFIG.SCORE_BASE + (newStreak * GAME_CONFIG.SCORE_PER_GUESS));
      setNewTarget();
    } else {
      // Wrong guess - reset streak but keep playing
      setStreak(0);
    }
    
    setCurrentGuess("");
    return true;
  }, [currentGuess, target, setNewTarget, streak]);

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
  }, [setNewTarget]);

  return {
    // State
    target,
    guesses,
    currentGuess,
    score,
    streak,
    
    // Actions
    submitGuess,
    addLetter,
    removeLetter,
    resetGame,
    
    // Constants
    config: GAME_CONFIG,
  };
}
