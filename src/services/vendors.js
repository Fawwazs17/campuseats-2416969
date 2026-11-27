import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

// Only files in src/services/ talk to Firestore. Components call these functions.
// Every subscribe function returns an unsubscribe function for useEffect cleanup.

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

// Students only see approved stalls (and the rules only allow that query).
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', true))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    // Week 7: the rules deny reading a stall that does not exist or is not approved
    // (e.g. /vendor/zzz). For the visitor that is simply "Vendor not found".
    (err) => (err.code === 'permission-denied' ? onData(null) : onError(err)),
  )
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    // vendorId on every item, so the cart knows which vendor each line belongs to
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}

// The stall this user owns (approved or not), or null.
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', false))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

// Approve the stall AND make its owner a vendor: both or neither.
export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

export const setVendorOpen = (vendorId, isOpen) => updateDoc(doc(db, 'vendors', vendorId), { isOpen })

export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, 'vendors', vendorId, 'menu')) // new item, auto id
  await setDoc(ref, { ...item, photoUrl: item.photoUrl || null, available: true })
}

export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })

export const deleteMenuItem = (vendorId, itemId) => deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
// Week 7: seeded shops are approved demo shops with no owner (set ownerUid in the console after seeding).
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), { ...vendor, approved: true, ownerUid: null })
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }
  await batch.commit()
}
