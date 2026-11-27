import VendorCard from '../components/VendorCard.jsx'
import RecentlyViewed from '../components/RecentlyViewed.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useVendors } from '../hooks/useVendors.js'
import useRecentlyViewed from '../hooks/useRecentlyViewed.js'

function HomePage() {
  const { vendors, loading, error, reload } = useVendors()
  // same per-user list as VendorPage, so items viewed there show up here
  const recent = useRecentlyViewed()

  if (loading) return <Loading text="Loading vendors…" />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <>
      <section>
        <h2 className="section-title">Choose a vendor</h2>
        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </section>
      <RecentlyViewed items={recent.items} onClear={recent.clear} />
    </>
  )
}

export default HomePage
