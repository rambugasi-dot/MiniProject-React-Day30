
function LessonCard({ number, title, detail, status, active }) {
  return (
    <div
      className={`p-2.5 sm:p-3 rounded-lg border flex items-center justify-between transition ${
        active
          ? 'bg-teal-50 border-teal-600'
          : 'border-gray-200 hover:bg-gray-50 cursor-pointer'
      }`}
    >
      <div>
        <p className={active ? 'font-bold text-teal-800' : 'font-medium text-gray-800'}>
          {number}. {title}
        </p>

        <span className="text-gray-500">
          {detail}
        </span>
      </div>

      <span
        className={`text-[10px] ${
          active
            ? 'font-bold bg-teal-700 text-white px-2 py-0.5 rounded'
            : 'text-gray-400'
        }`}
      >
        {status}
      </span>
    </div>
  )
}

export default LessonCard
