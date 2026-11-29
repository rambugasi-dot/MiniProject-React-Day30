
import { Link } from 'react-router-dom'

function StudentCard({ student }) {
  return (
    <Link
      to={`/students/${student.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md hover:border-teal-300 transition"
    >

      <div className="flex items-center gap-4">

        <img
          src={student.image}
          alt={`${student.firstName} ${student.lastName}`}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div className="min-w-0">
          <h2 className="font-bold text-gray-900">
            {student.firstName} {student.lastName}
          </h2>

          <p className="text-sm text-gray-500 break-all">
            {student.email}
          </p>
        </div>

      </div>

      <div className="mt-5 pt-4 border-t border-gray-100">

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Age</span>
          <span className="font-medium">{student.age} years</span>
        </div>

        <div className="flex justify-between text-sm mt-2">
          <span className="text-gray-500">Gender</span>
          <span className="font-medium capitalize">
            {student.gender}
          </span>
        </div>

      </div>

      <p className="text-teal-700 text-sm font-semibold mt-4">
        View Details →
      </p>

    </Link>
  )
}

export default StudentCard
