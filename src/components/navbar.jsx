
function Navbar() {
  return (
    <nav className="bg-[#f8f0e6] border-b border-gray-300 px-4 sm:px-6 xl:px-8 py-3.5 sm:py-4">
      <div className="max-w-6xl xl:max-w-[1280px] mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <i className="fi fi-br-graduation-cap text-teal-700 text-xl sm:text-2xl"></i>

          <h1 className="text-lg sm:text-xl xl:text-2xl font-bold text-gray-900">
            DibiEdu
          </h1>
        </div>

        {/* Menu Navigasi */}
        <div className="flex items-center gap-3 sm:gap-6 xl:gap-8 text-xs sm:text-sm xl:text-base font-medium text-gray-700">
          <a href="#" className="hover:text-teal-700">
            Home
          </a>

          <a href="#" className="text-teal-700 font-bold border-b-2 border-teal-700 pb-0.5">
            Materi
          </a>

          <a href="#" className="hover:text-teal-700">
            Tugas
          </a>

          <a href="#" className="hover:text-teal-700">
            Akun
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
