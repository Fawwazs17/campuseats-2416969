import { useContext } from 'react'
import { AuthContext } from '../context/auth-context.js'

// Same pattern as useCart(): the hook holds no state, it only reads AuthContext.
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}
