"use client";

import { useCallback } from "react";
import Keyboard from "@/components/Keyboard";
import WordMatrix from "@/components/WordMatrix";
import CurrentGuess from "@/components/CurrentGuess";
import GameStatus from "@/components/GameStatus";
import Toast from "@/components/Toast";
import { useGameState } from "@/hooks/useGameState";
import { useKeyboardInput } from "@/hooks/useKeyboardInput";

export default function Game() {
  const {
    target,
    guesses,
    currentGuess,
    score,
    streak,
    flashType,
    toasts,
    submitGuess,
    addLetter,
    removeLetter,
    resetGame,
    showToast,
    removeToast,
    config,
  } = useGameState();

  const handleKeyPress = useCallback((key) => {
    if (key === "Enter") {
      submitGuess();
    } else if (key === "Delete" || key === "Backspace") {
      removeLetter();
    } else if (/^[A-Z]$/.test(key)) {
      addLetter(key);
    }
  }, [submitGuess, removeLetter, addLetter]);

  useKeyboardInput(handleKeyPress);

  return (
    <div className="App">
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-8 row-start-2 items-center">
          <GameStatus
            score={score}
            streak={streak}
            onReset={resetGame}
          />


          {/* Toast notifications */}
          <div
            className="z-50 relative w-full flex flex-col items-center gap-2"
          >
            {toasts.map(t => (
              <Toast
                key={t.id}
                id={t.id}
                message={t.message}
                type={t.type}
                onComplete={() => removeToast(t.id)}
              />
            ))}
          </div>

          <CurrentGuess
            currentGuess={currentGuess}
            wordLength={config.WORD_LENGTH}
            flashType={flashType}
          />

          <WordMatrix
            target={target}
            guesses={guesses}
          />

          <Keyboard
            target={target}
            guesses={guesses}
            onKey={handleKeyPress}
          />
        </main>
      </div>
    </div>
  );
}
