import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Clean White Background */}
      <div className="fixed inset-0 bg-white -z-50"></div>
      
      {/* Subtle Emerald Wave Accent */}
      <div className="fixed inset-0 -z-40 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-emerald-50/40 via-emerald-50/20 to-transparent opacity-30"></div>
      </div>

      <Header />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
