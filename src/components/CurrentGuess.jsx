import { memo, useState, useEffect } from "react";
import LetterBox from "./LetterBox";
import { LETTER_STATUS } from "@/constants/game";

const CurrentGuess = memo(function CurrentGuess({ 
  currentGuess, 
  wordLength, 
  size = "md",
  flashType = null // "success", "error", or null
}) {
  const [isFlashing, setIsFlashing] = useState(false);
  const paddedGuess = currentGuess.padEnd(wordLength, " ");

  useEffect(() => {
    if (flashType) {
      setIsFlashing(true);
      const timer = setTimeout(() => {
        setIsFlashing(false);
      }, 100); // 50ms + 250ms flash duration
      return () => clearTimeout(timer);
    }
  }, [flashType]);

  const flashStyles = {
    success: "bg-green-500",
    error: "bg-red-500",
  };

  return (
    <div className="flex gap-1 mb-2">
      {paddedGuess.split("").map((letter, index) => (
        <LetterBox
          key={`current-${index}`}
          letter={letter}
          size={size}
          className={`
            transition-all duration-200 ease-out
            ${isFlashing && flashType ? flashStyles[flashType] : ''}
          `}
        />
      ))}
    </div>
  );
});

export default CurrentGuess;
