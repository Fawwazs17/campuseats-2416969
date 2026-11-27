import { Link } from 'react-router'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useMyOrders } from '../hooks/useMyOrders.js'

function OrdersPage() {
  const { orders, loading, error } = useMyOrders() // live from Firestore (was useCart().orders)

  if (loading) return <Loading text="Loading your orders…" />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  return (
    <section>
      <h2 className="section-title">My orders</h2>
      {orders.length === 0 ? (
        <p className="muted">
          No orders yet. <Link to="/">Browse vendors</Link>
        </p>
      ) : (
        <ul className="order-list">
          {orders.map((order) => (
            <li key={order.id} className="card">
              <p className="cart-name">
                {order.vendorName} · pickup {order.pickupTime}
              </p>
              <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
              <p className="muted">
                Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}
              </p>
              <p className="price">RM {order.total.toFixed(2)}</p>
              <OrderStatus status={order.status} />
              {/* change time / cancel only while the shop has not started cooking */}
              {order.status === 'Received' && <OrderActions order={order} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default OrdersPage
