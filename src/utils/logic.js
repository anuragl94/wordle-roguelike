import WORDS from "../data/words.json";
import { LETTER_STATUS } from "../constants/game";

export function getStatuses(guess, target) {
  const statuses = Array(guess.length).fill(LETTER_STATUS.UNUSED);

  // count letters in target
  const targetCounts = {};
  for (let i = 0; i < target.length; i++) {
    const t = target[i];
    targetCounts[t] = (targetCounts[t] || 0) + 1;
  }

  // greens (correct position)
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === target[i]) {
      statuses[i] = LETTER_STATUS.CORRECT_POSITION;
      targetCounts[guess[i]]--;
    }
  }

  // yellows (wrong position but exists)
  for (let i = 0; i < guess.length; i++) {
    if (statuses[i] === LETTER_STATUS.UNUSED) {
      const g = guess[i];
      if (targetCounts[g] > 0) {
        statuses[i] = LETTER_STATUS.WRONG_POSITION;
        targetCounts[g]--;
      }
    }
  }

  // mark remaining letters as absent
  for (let i = 0; i < guess.length; i++) {
    if (statuses[i] === LETTER_STATUS.UNUSED) {
      statuses[i] = LETTER_STATUS.ABSENT;
    }
  }

  return statuses;
}

export function mergeKeyboardStatuses(keyboardStatuses, guess, statuses) {
  guess.split("").forEach((letter, idx) => {
    const status = statuses[idx];
    const prev = keyboardStatuses[letter] ?? LETTER_STATUS.UNUSED;
    
    // ABSENT status should only be applied if we haven't seen this letter in a better status
    // Priority: CORRECT_POSITION > WRONG_POSITION > ABSENT > UNUSED
    if (status === LETTER_STATUS.ABSENT && prev >= LETTER_STATUS.WRONG_POSITION) {
      // Don't downgrade if we already know this letter exists
      return;
    }
    
    if (status > prev) {
      keyboardStatuses[letter] = status;
    }
  });
  return keyboardStatuses;
}

function createRandomPicker(array) {
  let lastIndex = -1;

  return function getRandom() {
    if (array.length === 0) return undefined;
    if (array.length === 1) return array[0];

    let index;
    do {
      index = Math.floor(Math.random() * array.length);
    } while (index === lastIndex);

    lastIndex = index;
    return array[index];
  };
}

export const getRandomWord = createRandomPicker(WORDS);

// TODO: Use Trie data structure for fast lookups
export function isWordValid(word) {
  return WORDS.includes(word);
}
