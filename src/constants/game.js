export const GAME_CONFIG = {
  WORD_LENGTH: 5,
  MAX_HISTORY: 5,
  SCORE_BASE: 0,
  SCORE_PER_GUESS: 100,
};

export const LETTER_STATUS = {
  UNUSED: 0,
  WRONG_POSITION: 1,
  CORRECT_POSITION: 2,
  ABSENT: 3,
  INPUT: 4,
};

export const KEYBOARD_ROWS = [
  "QWERTYUIOP".split(""),
  "ASDFGHJKL".split(""),
  ["Enter", ..."ZXCVBNM".split(""), "Delete"],
];
