import useLocalStorage from './useLocalStorage.js'
import { useAuth } from './useAuth.js'

// Personal feature (matric digit 9), Week 5 step: one Recently viewed list per user.
// Signed in: saved under ce-recent-<uid>. Guest: kept in state only, never saved.
export function recentKey(uid) {
  return `ce-recent-${uid}`
}

function useRecentlyViewed() {
  const { user } = useAuth()
  const [items, setItems] = useLocalStorage(user ? recentKey(user.uid) : null, [])

  // newest first, no duplicates, max 5
  function addViewed(item) {
    setItems((prev) => [item, ...prev.filter((v) => v.id !== item.id)].slice(0, 5))
  }

  function clear() {
    setItems([])
  }

  return { items, addViewed, clear }
}

export default useRecentlyViewed
