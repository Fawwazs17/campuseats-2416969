import { useEffect, useState } from 'react'
import { subscribeToVendors } from '../services/vendors.js'

// Week 6: all vendors, LIVE from Firestore (was a one-off fetch of vendors.json in Weeks 3-5).
export function useVendors() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0) // bump it to subscribe again after an error

  useEffect(() => {
    const unsubscribe = subscribeToVendors(
      (data) => {
        setVendors(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsubscribe // stop listening when the component unmounts
  }, [reloadKey])

  // Reset loading and error here, in the event handler, not inside the effect
  // (the lint rule react-hooks/set-state-in-effect does not allow setState at the top of an effect).
  function reload() {
    setLoading(true)
    setError(null)
    setReloadKey((k) => k + 1)
  }

  return { vendors, loading, error, reload }
}
