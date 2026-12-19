
function CourseDescription() {
  return (
    <div className="bg-white rounded-xl border border-gray-300 p-4 sm:p-6 xl:p-8 shadow-sm space-y-4">

      {/* Judul Rangkuman */}
      <h3 className="text-base sm:text-lg xl:text-xl font-bold text-gray-900 border-b border-gray-200 pb-2">
        Rangkuman Pembelajaran
      </h3>

      {/* Deskripsi */}
      <p className="text-xs sm:text-sm xl:text-base text-gray-700 leading-relaxed">
        HTML (<i>HyperText Markup Language</i>) adalah bahasa standar yang digunakan untuk membuat dan menyusun struktur halaman sebuah website. Setiap elemen dalam HTML ditulis menggunakan tag pembuka dan penutup.
      </p>

      {/* Poin Penting */}
      <h4 className="text-xs sm:text-sm xl:text-base font-bold text-gray-800">
        Poin Penting yang Dipelajari:
      </h4>

      <ul className="list-disc list-inside text-xs sm:text-sm xl:text-base text-gray-700 space-y-1">
        <li>
          Fungsi tag <code>&lt;!DOCTYPE html&gt;</code> untuk mendefinisikan dokumen HTML5.
        </li>

        <li>
          Bagian <code>&lt;head&gt;</code> untuk metadata dan judul halaman.
        </li>

        <li>
          Bagian <code>&lt;body&gt;</code> sebagai wadah konten utama yang tampil di layar browser.
        </li>

        <li>
          Penggunaan tag heading (<code>&lt;h1&gt;</code> sampai <code>&lt;h6&gt;</code>) dan paragraf (<code>&lt;p&gt;</code>).
        </li>
      </ul>

      {/* Download Materi */}
      <div className="bg-gray-100 rounded-lg p-3 sm:p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-0 mt-4">

        <div className="flex items-center gap-2 text-xs xl:text-sm text-gray-700">
          <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4 text-teal-700"
        >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
        </svg>
          <span>Modul-1-HTML-Dasar.pdf (1.2 MB)</span>
        </div>

        <button className="w-full sm:w-auto px-3.5 py-1.5 bg-teal-700 text-white text-xs xl:text-sm font-semibold rounded hover:bg-teal-800 transition text-center">
          Unduh PDF
        </button>

      </div>

      {/* Navigasi Materi */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-0 pt-4 border-t border-gray-200">

        <button className="w-full sm:w-auto px-4 py-2 border border-gray-300 text-gray-600 rounded text-xs xl:text-sm font-semibold hover:bg-gray-100 text-center">
          &larr; Materi Sebelumnya
        </button>

        <button className="w-full sm:w-auto px-4 py-2 bg-teal-700 text-white rounded text-xs xl:text-sm font-semibold hover:bg-teal-800 text-center">
          Materi Selanjutnya &rarr;
        </button>

      </div>

    </div>
  )
}

export default CourseDescription
