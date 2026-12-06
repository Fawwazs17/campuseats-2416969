// Personal feature (matric digit 9): Recently viewed.
// Week 8 step: the list logic is a pure function (no React, no Firebase), so it is easy to test.

export const MAX_RECENT = 5

// Returns a NEW list with `item` first: no duplicates (same id), newest first, at most `max` items.
// The list passed in is never changed.
export function addRecent(list, item, max = MAX_RECENT) {
  return [item, ...list.filter((v) => v.id !== item.id)].slice(0, max)
}
