import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

// Personal feature (matric digit 9), Week 6 step: Recently viewed lives in Firestore.
// One document per user: recent/{uid} = { items: [ { id, name, price, vendorId } ], updatedAt }

export function subscribeToRecent(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []), // no document yet = empty list
    onError,
  )
}

// setDoc replaces the whole document (and creates it the first time).
export function saveRecent(uid, items) {
  return setDoc(doc(db, 'recent', uid), { items, updatedAt: serverTimestamp() })
}
