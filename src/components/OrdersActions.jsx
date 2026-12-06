import { useState, useEffect } from 'react'
import { changePickupTime, cancelOrder } from '../services/orders.js'
 
// Update and cancel order.
// OrdersPage shows it only while status is 'Received'.
function OrderActions({ order }) {
  const [time, setTime] = useState(order.pickupTime)
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now()) //check if user can cancel the order

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const createdAt = order.createdAt?.toMillis()

  const canModify =
    createdAt != null &&
    order.status === 'Received' &&
    now < createdAt + 5*60*1000 //checks every second whether 5 minute rule has expired
 
  async function handleSaveTime() {
    setError('')
    if (time < '07:00' || time > '22:00') {
      setError('Pickup must be between 7:00 am and 10:00 pm.')
      return
    }
    try {
      await changePickupTime(order.id, time)
    } catch (err) {
      setError(`Could not change the time: ${err.message}`)
    }
  }
 
  async function handleCancel() {
    setError('')
    const ok = window.confirm(`Cancel your order from ${order.vendorName}?`)
    if (!ok) return
    try {
      await cancelOrder(order.id)
    } catch (err) {
      setError(`Could not cancel the order: ${err.message}`)
    }
  }
 
  return (
    <div className="order-actions">
      <label htmlFor={`time-${order.id}`}>Pickup</label>

      <input
        id={`time-${order.id}`}
        type="time"
        value={time}
        disabled={!canModify}
        onChange={(e) => setTime(e.target.value)}
      />

      <button
        type="button"
        className="btn btn-small"
        onClick={handleSaveTime}
        disabled={!canModify || time === order.pickupTime}
      >
        Save time
      </button>

      <button
        type="button"
        className="link danger"
        onClick={handleCancel}
        disabled={!canModify}
      >
        Cancel order
      </button>

      <p className="muted">
        {createdAt == null
          ? 'Waiting for order confirmation...'
          : canModify
            ? 'You can cancel your order within 5 minutes of placing it.'
            : 'This order cannot be cancelled.'}
      </p>

      {error && (
        <p className="field-error" role="alert">{error}</p>
      )}
    </div>
  )
}
 
export default OrderActions