
function CourseHeader({ courseName, moduleName, title, description }) {
  return (
    <div className="mb-6 sm:mb-8">

      {/* Breadcrumb */}
      <p className="text-xs sm:text-sm text-gray-500 mb-2">
        Kursus: {courseName} &gt; {moduleName}
      </p>

      {/* Judul Materi */}
      <h2 className="text-xl sm:text-2xl xl:text-3xl font-bold text-gray-900 leading-tight">
        {title}
      </h2>

      {/* Deskripsi Materi */}
      {description && (
        <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
          {description}
        </p>
      )}

    </div>
  )
}

export default CourseHeader
