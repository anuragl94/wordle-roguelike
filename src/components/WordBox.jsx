import { memo } from "react";
import LetterBox from "./LetterBox";

const WordBox = memo(function WordBox({ word, statuses, size = "md", isTransitioning = false }) {
  return (
    <div className="flex gap-1 mb-2 justify-center">
      {word.map((letter, index) => (
        <LetterBox
          key={`${letter}${index}`}
          letter={letter}
          status={statuses[index]}
          size={size}
          className={`
            transition-all duration-200 ease-out
            ${isTransitioning ? 'opacity-80' : 'opacity-100'}
          `}
        />
      ))}
    </div>
  );
});

export default WordBox;
