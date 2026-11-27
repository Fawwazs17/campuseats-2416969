import { Link, useParams } from 'react-router'
import MenuList from '../components/MenuList.jsx'
import RecentlyViewed from '../components/RecentlyViewed.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useVendor } from '../hooks/useVendor.js'
import useRecentlyViewed from '../hooks/useRecentlyViewed.js'

function VendorPage() {
  const { id } = useParams() // from the :id part of the URL, e.g. /vendor/2416969-kedai-ayam-gunting
  const { vendor, menu, loading, error } = useVendor(id) // live from Firestore
  const recent = useRecentlyViewed()

  function handleView(item) {
    // keep the vendor id so the link can go back to this page
    recent.addViewed({ ...item, vendorId: id })
  }

  if (loading) return <Loading text="Loading menu…" />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) {
    return (
      <section className="card">
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">There is no vendor called “{id}”.</p>
        <Link to="/">Back to vendors</Link>
      </section>
    )
  }

  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = menu.map((item) => ({ ...item, vendorName: vendor.name, vendorOwnerUid: vendor.ownerUid ?? null }))

  return (
    <>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <section>
        <h2 className="section-title">Menu: {vendor.name}</h2>
        <p className="muted">
          {vendor.location} · Open {vendor.openHours}
        </p>
        <MenuList items={items} onView={handleView} />
      </section>
      <RecentlyViewed items={recent.items} onClear={recent.clear} />
    </>
  )
}

export default VendorPage
