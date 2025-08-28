import { useCallback, useEffect } from "react";

export function useKeyboardInput(onKeyPress) {
  const handleKeyDown = useCallback((event) => {
    // Ignore IME composing and browser shortcuts
    if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) {
      return;
    }

    const key = event.key.length === 1 ? event.key.toUpperCase() : event.key;
    onKeyPress(key);
  }, [onKeyPress]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return { handleKeyDown };
}
