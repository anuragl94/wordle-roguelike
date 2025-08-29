import { memo } from "react";

const GameStatus = memo(function GameStatus({
  score,
  streak,
  onReset
}) {
  return (
    <div className="text-center space-y-4">
      <button
        onClick={onReset}
        className="cursor-pointer px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        Reset
      </button>
      <div className="text-lg">Score: {score} | Streak: {streak}x</div>
    </div>
  );
});

export default GameStatus;
