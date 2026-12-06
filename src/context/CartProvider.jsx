import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

// Holds the cart so every page can read it with useCart().
// Week 6: placed orders live in Firestore now (services/orders.js), not here.
function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', []) // each line is { item, qty }

  // Week 8: useCallback gives the SAME function every render, so memo(MenuItemCard) can skip work.
  const addToCart = useCallback(
    (item) => {
      setCart((prevCart) => {
        const existing = prevCart.find((line) => line.item.id === item.id)
        if (existing) {
          return prevCart.map((line) => (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
        }
        return [...prevCart, { item, qty: 1 }] // a NEW array, never cart.push()
      })
    },
    [setCart],
  )

  const changeQty = useCallback(
    (id, delta) => {
      setCart((prevCart) =>
        prevCart
          .map((line) => (line.item.id === id ? { ...line, qty: line.qty + delta } : line))
          .filter((line) => line.qty > 0),
      )
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (id) => {
      setCart((prevCart) => prevCart.filter((line) => line.item.id !== id))
    },
    [setCart],
  )

  // TODO 1
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // useMemo: a new value object only when the cart changes.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return { cart, count, total, addToCart, changeQty, removeFromCart, clearCart }
  }, [cart, addToCart, changeQty, removeFromCart, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
