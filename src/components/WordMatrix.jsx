import { memo, useMemo } from "react";
import WordBox from "@/components/WordBox";
import { getStatuses } from "@/utils/logic";
import { GAME_CONFIG } from "@/constants/game";

const WordMatrix = memo(function WordMatrix({ target, guesses }) {
  const wordStatuses = useMemo(
    () =>
      guesses.slice(-GAME_CONFIG.MAX_HISTORY).map((word) => ({
        word,
        statuses: getStatuses(word, target),
      })),
    [target, guesses]
  );

  // Create fixed height container with consistent spacing
  const containerHeight = GAME_CONFIG.MAX_HISTORY * 48; // 48px per row (40px height + 8px margin)

  return (
    <div 
      className="space-y-2"
      style={{ height: `${containerHeight}px` }}
    >
      {wordStatuses.map(({ word, statuses }, i) => (
        <WordBox 
          key={`${word}-${i}`} 
          word={word.split("")} 
          statuses={statuses} 
        />
      ))}
      
      {/* Fill remaining space with empty rows if needed */}
      {Array.from({ length: Math.max(0, GAME_CONFIG.MAX_HISTORY - wordStatuses.length) }).map((_, i) => (
        <div key={`empty-${i}`} className="h-10 mb-2" />
      ))}
    </div>
  );
});

export default WordMatrix;
