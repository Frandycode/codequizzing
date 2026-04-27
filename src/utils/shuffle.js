/**
 * shuffle.js
 * Fisher-Yates shuffle utilities.
 */

/**
 * Returns a new array with elements in random order.
 * Does not mutate the original array.
 * @template T
 * @param {T[]} arr
 * @returns {T[]}
 */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Shuffles an array of answer options while trying to avoid placing
 * the correct answer at the same position as the previous question.
 * Retries up to 10 times; falls back to whatever the last shuffle produced.
 *
 * @param {object[]} options       - Answer option objects (must have `isCorrect`)
 * @param {number}   lastCorrectIdx - Index of the correct answer in the previous question
 * @returns {object[]}
 */
export function shuffleAvoidPos(options, lastCorrectIdx) {
  let result;
  let tries = 0;
  do {
    result = shuffle(options);
    tries++;
  } while (tries < 10 && result.findIndex((o) => o.isCorrect) === lastCorrectIdx);
  return result;
}
