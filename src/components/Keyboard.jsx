import { memo, useMemo } from "react";
import { getStatuses, mergeKeyboardStatuses } from "@/utils/logic";
import LetterBox from "./LetterBox";
import { KEYBOARD_ROWS, LETTER_STATUS } from "@/constants/game";

const Keyboard = memo(function Keyboard({ target, guesses, onKey }) {
  const keyboardStatuses = useMemo(() => {
    let statuses = {};
    guesses.forEach((word) => {
      if (word.trim()) { // Only process non-empty words
        const s = getStatuses(word, target);
        statuses = mergeKeyboardStatuses(statuses, word, s);
      }
    });
    return statuses;
  }, [target, guesses]);

  const getKeySize = (key) => {
    return key === "Enter" || key === "Delete" ? "lg" : "md";
  };

  const getKeyClasses = (key) => {
    const baseClasses = "flex items-center justify-center font-bold rounded cursor-pointer hover:opacity-80 transition-opacity";
    const sizeClasses = key === "Enter" || key === "Delete" ? "w-16 h-12" : "w-10 h-12";
    return `${baseClasses} ${sizeClasses}`;
  };

  return (
    <div className="flex flex-col gap-2">
      {KEYBOARD_ROWS.map((row, rIdx) => (
        <div key={rIdx} className="flex justify-center gap-1">
          {row.map((key) => {
            const letter = key.length === 1 ? key.toUpperCase() : key;
            const status = keyboardStatuses[letter] ?? LETTER_STATUS.UNUSED;

            return (
              <button
                key={key}
                onClick={() => onKey(key)}
                className={getKeyClasses(key)}
              >
                {key === "Enter" || key === "Delete" ? (
                  <span className="text-sm">{key}</span>
                ) : (
                  <LetterBox
                    letter={letter}
                    status={status}
                    size="sm"
                    className="!w-8 !h-8"
                  />
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
});

export default Keyboard;
