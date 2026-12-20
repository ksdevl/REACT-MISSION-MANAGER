
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Notification from '../common/Notification'

function Layout() {
  return (
    <div className="app-layout">
      <Header />

      <Notification />

      <main className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default Layout
