import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Loading } from './Status.jsx'

// The same header and footer on every page; <Outlet /> is where the current page goes.
function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        {/* Week 8: shown while a lazy page (dashboard, admin, seed) downloads */}
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default Layout
