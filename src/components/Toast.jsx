import { memo, useEffect, useState } from "react";

const Toast = memo(function Toast({ id, message, type = "info", onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        onComplete?.();
      }, 300); // Wait for fade out animation
    }, 100); // Time for the toast to stay on screen before fading out

    return () => clearTimeout(timer);
  }, [onComplete]);

  const typeStyles = {
    error: "text-red-500",
    success: "text-green-500",
    info: "text-gray-400",
  };

  return (
    <div
      className={`
        absolute px-3 py-1 font-semibold select-none
        transition-all duration-300 ease-out
        ${typeStyles[type]}
        ${isVisible ? 'opacity-100 translate-y-0' : 'animate-fade-up'}
      `}
    >
      {message}
    </div>
  );
});

export default Toast;
