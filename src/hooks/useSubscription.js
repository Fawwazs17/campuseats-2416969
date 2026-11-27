import { useEffect, useState } from 'react'

// One hook for any "subscribeTo…" service function. deps = the arguments it needs.
// Example: useSubscription(subscribeToMyVendor, [user?.uid]) calls
// subscribeToMyVendor(user.uid, onData, onError) and gives back { data, loading, error }.
export function useSubscription(subscribe, deps, initial = null) {
  const [data, setData] = useState(initial)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (deps.some((d) => d == null)) return // wait until e.g. user.uid exists
    // Lab 7 sheet code: show "loading" again when the deps change (e.g. another vendorId).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true)
    const unsubscribe = subscribe(
      ...deps,
      (value) => {
        setData(value)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsubscribe
    // deps is the list of arguments, so it is also the effect's dependency list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error }
}
