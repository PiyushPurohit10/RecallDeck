import { add } from './deck.js'
import { shift } from '../shared/calendar.js'

const samples = [
  ['Squares of a Sorted Array', 'Two pointers', 'Easy', 'squares-of-a-sorted-array',
    'Where can the greatest absolute value be?',
    'Compare both ends. Write the larger square into the last free slot, then move that pointer inward. Time O(n), output space O(n).'],
  ['Maximum Subarray', 'Dynamic programming', 'Medium', 'maximum-subarray',
    'Should the best sum ending here start fresh?',
    'Initialize current and best to the first value. For each x, set current = max(x, current + x), then update best. This handles all-negative input.'],
  ['Find Pivot Index', 'Prefix sums', 'Easy', 'find-pivot-index',
    'Compute the right sum before adding the current value to the left.',
    'Sum the array once. At each index compare left with total minus left minus the current value. Return the first match.'],
  ['Move Zeroes', 'Two pointers', 'Easy', 'move-zeroes',
    'Keep track of the next position for a non-zero value.',
    'Scan from left to right. Swap each non-zero with the write position and advance write only on a non-zero.'],
  ['Search in Rotated Sorted Array', 'Binary search', 'Medium', 'search-in-rotated-sorted-array',
    'At least one half remains sorted.',
    'Check the middle first. Identify the sorted half and keep it only if its endpoints include the target. Otherwise discard that half.']
]

export function loadExamples(deck, day) {
  for (const [i, row] of samples.entries()) {
    const [title, topic, level, slug, hint, notes] = row
    if (deck.cards.some(c => c.title === title)) continue
    add(deck, { title, topic, level, hint, notes, link: 'https://leetcode.com/problems/' + slug + '/' }, day)
    deck.cards[0].due = shift(day, Math.max(0, i - 2))
  }
}
