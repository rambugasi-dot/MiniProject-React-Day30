
import LessonCard from './LessonCard'

function LessonList() {
  const lessons = [
    {
      id: 1,
      title: 'Pengenalan HTML & Struktur',
      detail: 'Video • 15 Menit',
      status: 'Aktif',
      active: true
    },
    {
      id: 2,
      title: 'Tag Heading, Paragraf & Teks',
      detail: 'Video • 20 Menit',
      status: 'Belum',
      active: false
    },
    {
      id: 3,
      title: 'Menambahkan Gambar & Link',
      detail: 'Video • 18 Menit',
      status: 'Belum',
      active: false
    },
    {
      id: 4,
      title: 'Dasar CSS & Styling Sederhana',
      detail: 'Video • 25 Menit',
      status: 'Belum',
      active: false
    },
    {
      id: 5,
      title: 'Kuis Latihan Pemahaman',
      detail: '10 Soal Pilihan Ganda',
      status: 'Kuis',
      active: false
    }
  ]

  return (
    <div className="bg-white rounded-xl border border-gray-300 p-4 sm:p-5 xl:p-6 shadow-sm">

      <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">
        Daftar Materi Kursus
      </h3>

      <div className="space-y-2">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            number={lesson.id}
            title={lesson.title}
            detail={lesson.detail}
            status={lesson.status}
            active={lesson.active}
          />
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-gray-200">

        <div className="flex justify-between text-xs sm:text-sm mb-2">
          <span className="font-medium text-gray-700">
            Progres Kursus
          </span>

          <span className="font-bold text-teal-800">
            20%
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-teal-700 h-2 rounded-full"
            style={{ width: '20%' }}
          ></div>
        </div>

      </div>
    </div>
  )
}

export default LessonList
