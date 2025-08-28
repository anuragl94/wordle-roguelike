import { memo } from "react";
import LetterBox from "./LetterBox";

const WordBox = memo(function WordBox({ word, statuses, size = "md" }) {
  return (
    <div className="flex gap-1 mb-2">
      {word.map((letter, index) => (
        <LetterBox
          key={`${letter}${index}`}
          letter={letter}
          status={statuses[index]}
          size={size}
        />
      ))}
    </div>
  );
});

export default WordBox;
