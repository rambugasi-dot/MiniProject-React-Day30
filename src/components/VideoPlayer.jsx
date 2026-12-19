
import thumbnail from '../assets/1-crop.png'

function VideoPlayer() {
  return (
    <div className="bg-white rounded-xl border border-gray-300 overflow-hidden shadow-sm">

      {/* Video Thumbnail */}
      <div className="relative bg-gray-900 aspect-video flex items-center justify-center">

        <img
          src={thumbnail}
          alt="Thumbnail Materi"
          className="w-full h-full object-cover opacity-70"
        />

        {/* Overlay Video */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-4">

          <button className="w-12 h-12 sm:w-14 sm:h-14 xl:w-16 xl:h-16 bg-teal-700 hover:bg-teal-800 text-white rounded-full flex items-center justify-center shadow-md mb-2 transition">
            <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5"
          >
          <path d="M8 5v14l11-7z" />
          </svg>
          </button>

          <span className="text-xs sm:text-sm xl:text-base font-semibold">
            Putar Video Pembelajaran (15 Menit)
          </span>

        </div>
      </div>

      {/* Informasi Video */}
      <div className="p-3.5 sm:p-4 flex flex-col sm:flex-row justify-between text-xs xl:text-sm text-gray-500 border-t border-gray-200 gap-1 sm:gap-0">

        <span>
          Pemateri: <b>Dimas Pratama</b>
        </span>

        <span>
          Dipublikasikan: Oktober 2026
        </span>

      </div>

    </div>
  )
}

export default VideoPlayer
