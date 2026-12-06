import { useCallback, useMemo, useEffect } from 'react'
import {doc, onSnapshot} from 'firebase/firestore'
import {db} from '../firebase.js'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import {useAuth} from '../hooks/useAuth.js'

const EMPTY_CART =[]

export function CartProvider({ children }) {

  const {user} = useAuth()
  const [cart, setCart] = useLocalStorage( user ? `campuseats-cart-${user.uid}`: null, 
    EMPTY_CART, !!user)
 
  // useCallback: the SAME function every render, so memo(MenuItemCard) can skip work.
  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)
      if (existing) return prev.map((line) => (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
      return [...prev, { item, qty: 1 }]
    })
  }, [setCart])
 
  const changeQty = useCallback((itemId, delta) => {
    setCart((prev) => prev
      .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
      .filter((line) => line.qty > 0))
  }, [setCart])
 
  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => {
      if (!prev.some((line) => line.item.id === itemId)){
        return prev
      }
      return prev.filter((line) => line.item.id !== itemId)
    })
  }, [setCart])
 
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])
 
  useEffect(() => {
    const unsubscribers =[]

    cart.forEach(({item}) => {
      //monitor shop status
      const vendorRef = doc(db, 'vendors', item.vendorId)

      const unsubscribeVendor = onSnapshot(vendorRef, {includeMetadataChanges: true}, (snapshot) => {
        if (snapshot.metadata.fromCache) return 

        if(!snapshot.exists()||!snapshot.data().isOpen){
          removeFromCart(item.id)
        }
      }, (error) => {
        console.error('Could not verify vendor:', error)
      })

      //monitor menu item status
      const itemRef=doc(db, 'vendors', item.vendorId, 'menu', item.id)

      const unsubscribeItem = onSnapshot(itemRef, {includeMetadataChanges: true}, (snapshot) => {
        if (snapshot.metadata.fromCache) return 

        if(!snapshot.exists()||!snapshot.data().available){
          removeFromCart(item.id)
        }
      }, (error) => {
        console.error('Could not verify menu item:', error)
      })

      unsubscribers.push(unsubscribeVendor, unsubscribeItem)
    })

    //stop old listeners when the cart changes
    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe())
    }
  }, [cart, removeFromCart])

  // useMemo: a new value object only when the cart changes.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return { cart, count, total, addToCart, changeQty, removeFromCart, clearCart }
  }, [cart, addToCart, changeQty, removeFromCart, clearCart])
 
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}