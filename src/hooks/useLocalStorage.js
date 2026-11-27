import { useEffect, useState } from 'react'

function readSaved(key, initialValue) {
  if (key === null) return initialValue // no key (e.g. a guest): nothing saved
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  } catch {
    return initialValue // storage blocked or the saved text is not valid JSON
  }
}

// Like useState, but the value is saved in localStorage and survives a page refresh.
// Week 5: the key may change (a user logs in) or be null (a guest: keep it in state, never save).
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readSaved(key, initialValue))
  const [prevKey, setPrevKey] = useState(key)

  // The key changed (log in, log out, another user): load the value saved under the new key.
  if (key !== prevKey) {
    setPrevKey(key)
    setValue(readSaved(key, initialValue))
  }

  useEffect(() => {
    if (key === null) return
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or blocked: keep working with state only
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
