import { useEffect, useState } from 'react'
import { useAuth } from './useAuth.js'
import { subscribeToRecent, saveRecent } from '../services/recent.js'
import { addRecent } from '../features.js'

// Personal feature (matric digit 9): Recently viewed, newest first, no duplicates, max 5.
// Week 6 step: a signed-in user's list is saved in Firestore at recent/{uid} and read LIVE,
// so it is the same on two browsers. A guest's list is kept in state only and never saved.
function useRecentlyViewed() {
  const { user } = useAuth()
  const [saved, setSaved] = useState({ uid: null, items: [] }) // the list from Firestore, and whose it is
  const [guestItems, setGuestItems] = useState([])

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToRecent(
      user.uid,
      (items) => setSaved({ uid: user.uid, items }),
      (err) => console.error('Recently viewed:', err.message),
    )
    return unsubscribe // stop listening on log out or when the page closes
  }, [user])

  // After Log out (or before the first snapshot) never show another user's list.
  const items = user ? (saved.uid === user.uid ? saved.items : []) : guestItems

  function setItems(next) {
    if (user) {
      // no setSaved here: onSnapshot brings the new list back by itself
      saveRecent(user.uid, next).catch((err) => console.error('Recently viewed:', err.message))
    } else {
      setGuestItems(next)
    }
  }

  function addViewed(item) {
    const viewed = { id: item.id, name: item.name, price: item.price, vendorId: item.vendorId }
    setItems(addRecent(items, viewed)) // Week 8: the rule lives in features.js and is tested
  }

  function clear() {
    setItems([])
  }

  return { items, addViewed, clear }
}

export default useRecentlyViewed
