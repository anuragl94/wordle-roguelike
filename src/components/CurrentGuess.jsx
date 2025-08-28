import { memo } from "react";
import LetterBox from "./LetterBox";
import { LETTER_STATUS } from "@/constants/game";

const CurrentGuess = memo(function CurrentGuess({ 
  currentGuess, 
  wordLength, 
  size = "md" 
}) {
  const paddedGuess = currentGuess.padEnd(wordLength, " ");

  return (
    <div className="flex gap-1 mb-2">
      {paddedGuess.split("").map((letter, index) => (
        <LetterBox
          key={`current-${index}`}
          letter={letter}
          size={size}
          status={LETTER_STATUS.INPUT}
        />
      ))}
    </div>
  );
});

export default CurrentGuess;
