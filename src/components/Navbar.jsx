
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const menuClass = ({ isActive }) =>
    isActive
      ? 'text-teal-700 font-bold border-b-2 border-teal-700 pb-0.5'
      : 'hover:text-teal-700'

  return (
    <nav className="bg-[#f8f0e6] border-b border-gray-300 px-4 sm:px-6 xl:px-8 py-3.5 sm:py-4">

      <div className="max-w-6xl xl:max-w-[1280px] mx-auto flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2 sm:gap-3">

          <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5 sm:w-6 sm:h-6 text-teal-700"
          >
          <path d="m2 10 10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v5c4 3 8 3 12 0v-5M22 10v6" />
          </svg>

          <h1 className="text-lg sm:text-xl xl:text-2xl font-bold text-gray-900">
            DibiEdu
          </h1>

        </Link>

        <div className="flex items-center gap-3 sm:gap-6 xl:gap-8 text-xs sm:text-sm xl:text-base font-medium text-gray-700">

          <NavLink to="/" end className={menuClass}>
            Home
          </NavLink>

          <NavLink to="/materi" className={menuClass}>
            Materi
          </NavLink>

          <NavLink to="/students" className={menuClass}>
            Students
          </NavLink>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
