
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getUserById } from '../services/api'

function StudentDetail() {

  // Mengambil ID siswa dari URL
  const { id } = useParams()

  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Mengambil detail siswa dari API
  useEffect(() => {

    async function fetchStudent() {

      try {
        setLoading(true)
        setError('')

        const data = await getUserById(id)

        setStudent(data)

      } catch (err) {

        setError(err.message)

      } finally {

        setLoading(false)

      }

    }

    fetchStudent()

  }, [id])

  // Tampilan loading
  if (loading) {
    return (
      <p className="text-center py-20 text-teal-700">
        Loading student detail...
      </p>
    )
  }

  // Tampilan error
  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">

        <p className="bg-red-100 text-red-700 p-4 rounded-lg">
          {error}
        </p>

        <Link
          to="/students"
          className="inline-block mt-5 text-teal-700 hover:underline"
        >
          Back to Students
        </Link>

      </div>
    )
  }

  // Tampilan jika siswa tidak ditemukan
  if (!student) {
    return <p className="text-center py-20">Student not found.</p>
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">

      {/* Tombol kembali */}
      <Link
        to="/students"
        className="inline-block mb-6 text-teal-700 font-medium hover:underline"
      >
        ← Back to Students
      </Link>

      {/* Profile Header */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

          <img
            src={student.image}
            alt={`${student.firstName} ${student.lastName}`}
            className="w-28 h-28 rounded-full object-cover border-4 border-teal-100"
          />

          <div className="text-center sm:text-left">

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {student.firstName} {student.lastName}
            </h1>

            <p className="text-gray-500 mt-2">
              {student.email}
            </p>

            <span className="inline-block mt-3 px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
              Student ID: {student.id}
            </span>

          </div>

        </div>

        {/* Personal Information */}
        <div className="mt-8 pt-6 border-t border-gray-200">

          <h2 className="text-xl font-bold text-gray-900 mb-5">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <InfoItem label="First Name" value={student.firstName} />

            <InfoItem label="Last Name" value={student.lastName} />

            <InfoItem label="Age" value={`${student.age} years`} />

            <InfoItem label="Gender" value={student.gender} />

            <InfoItem label="Email" value={student.email} />

            <InfoItem label="Phone" value={student.phone} />

            <InfoItem label="Username" value={student.username} />

            <InfoItem label="Birth Date" value={student.birthDate} />

            <InfoItem label="University" value={student.university} />

            <InfoItem
              label="Company"
              value={student.company?.name || 'Not available'}
            />

          </div>

        </div>

      </div>

    </main>
  )
}

// Reusable component untuk menampilkan informasi
function InfoItem({ label, value }) {

  return (
    <div className="bg-gray-50 p-4 rounded-lg">

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="font-medium text-gray-900 mt-1 break-words">
        {value || 'Not available'}
      </p>

    </div>
  )
}

export default StudentDetail
