import { memo } from "react";
import { LETTER_STATUS } from "@/constants/game";

const LetterBox = memo(function LetterBox({ 
  letter, 
  status = LETTER_STATUS.UNUSED, 
  size = "md", 
  className = "" 
}) {
  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  const statusColors = {
    [LETTER_STATUS.UNUSED]: "bg-gray-200 text-gray-700 border-gray-300",
    [LETTER_STATUS.WRONG_POSITION]: "bg-yellow-500 text-black border-yellow-600",
    [LETTER_STATUS.CORRECT_POSITION]: "bg-green-600 text-white border-green-700",
    [LETTER_STATUS.ABSENT]: "bg-gray-600 text-white border-gray-700",
    [LETTER_STATUS.INPUT]: "bg-gray-200 text-black border-gray-300",
  };

  return (
    <span
      className={`
        ${sizeClasses[size]}
        flex items-center justify-center 
        font-bold uppercase rounded border-2
        ${statusColors[status]}
        ${className}
      `}
    >
      {letter || ""}
    </span>
  );
});

export default LetterBox;
