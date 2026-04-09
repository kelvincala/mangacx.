import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link 
          to="/" 
          className="text-2xl font-semibold tracking-tight"
        >
          Mangacx
        </Link>
        <nav className="hidden gap-8 text-sm md:flex">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/help-center">Help Center</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <Link
          to="/contact"
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700"
        >
          Book a Call
        </Link>
      </div>
    </header>
  )
}