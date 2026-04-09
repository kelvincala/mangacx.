import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div className="font-semibold text-slate-900">Mangacx</div>
        <div className="flex gap-6">
          <Link to="/services">Services</Link>
          <Link to="/help-center">Help Center</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Book a Call</Link>
        </div>
        <div>© 2026 Mangacx. All rights reserved.</div>
      </div>
    </footer>
  )
}