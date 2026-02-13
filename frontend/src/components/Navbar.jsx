import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  const isActive = (path) =>
    location.pathname === path
      ? 'bg-white/20 text-white'
      : 'text-blue-100 hover:bg-white/10 hover:text-white'

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo + Title */}
        <div className="flex items-center space-x-3">
          <div className="bg-white text-blue-700 font-bold rounded-lg px-3 py-1">
            SD
          </div>
          <span className="text-white text-lg font-semibold tracking-wide">
            Software Defect Detection
          </span>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center space-x-4 text-sm">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg transition ${isActive('/')}`}
          >
            Home
          </Link>

          <Link
            to="/dashboard"
            className={`px-4 py-2 rounded-lg transition ${isActive('/dashboard')}`}
          >
            Dashboard
          </Link>

          {/* Profile / Menu Icon */}
          <div className="ml-2 bg-white/20 p-2 rounded-full cursor-pointer hover:bg-white/30 transition">
            ☰
          </div>
        </div>
      </div>
    </nav>
  )
}
