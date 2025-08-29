import { memo, useMemo, useState, useEffect } from "react";
import WordBox from "@/components/WordBox";
import { getStatuses } from "@/utils/logic";
import { GAME_CONFIG } from "@/constants/game";

const WordMatrix = memo(function WordMatrix({ target, guesses }) {
  const [prevTarget, setPrevTarget] = useState(target);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (prevTarget !== target) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setPrevTarget(target);
      }, 200); // 200ms transition duration
      return () => clearTimeout(timer);
    }
  }, [target, prevTarget]);

  const wordStatuses = useMemo(
    () =>
      guesses.slice(-GAME_CONFIG.MAX_HISTORY).map((word) => ({
        word,
        statuses: getStatuses(word, target),
        prevStatuses: getStatuses(word, prevTarget),
      })),
    [target, prevTarget, guesses]
  );

  // Create fixed height container with consistent spacing
  const containerHeight = GAME_CONFIG.MAX_HISTORY * 48; // 48px per row (40px height + 8px margin)

  return (
    <div
      className="space-y-2 relative w-full"
      style={{ height: `${containerHeight}px` }}
    >
      {wordStatuses.map(({ word, statuses, prevStatuses }, i) => (
        <WordBox
          key={`${word}-${i}`}
          word={word.split("")}
          statuses={isTransitioning ? prevStatuses : statuses}
          isTransitioning={isTransitioning}
        />
      ))}

      {/* Fill remaining space with empty rows if needed */}
      {Array.from({ length: Math.max(0, GAME_CONFIG.MAX_HISTORY - wordStatuses.length) }).map((_, i) => (
        <div key={`empty-${i}`} className="h-10 mb-2" />
      ))}
      {!guesses.length ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-500">
          Start guessing!
        </div>
      ) : null}
    </div>
  );
});

export default WordMatrix;
