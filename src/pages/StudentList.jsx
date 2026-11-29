
import { useState, useEffect } from 'react'
import { getUsers } from '../services/api'
import StudentCard from '../components/StudentCard'

function StudentList() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [currentPage, setCurrentPage] = useState(1)

  const usersPerPage = 10

  // Mengambil data siswa dari API
  useEffect(() => {

    async function fetchUsers() {

      try {
        setLoading(true)
        setError('')

        const skip = (currentPage - 1) * usersPerPage

        const data = await getUsers(usersPerPage, skip)

        setUsers(data.users)

      } catch (err) {

        setError(err.message)

      } finally {

        setLoading(false)

      }

    }

    fetchUsers()

  }, [currentPage])

  // Menghitung jumlah halaman
  const totalPages = 3

  return (
    <main className="max-w-6xl xl:max-w-[1280px] mx-auto px-4 py-10">

      <div className="mb-8">

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Student Management
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola dan lihat informasi siswa DibiEdu.
        </p>

      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center py-10 text-teal-700">
          Loading student data...
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      {/* Student List */}
      {!loading && !error && (

        <>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {users.map((student) => (

              <StudentCard
                key={student.id}
                student={student}
              />

            ))}

          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 mt-10">

            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-5 py-2 rounded-lg border border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
            >
              Previous
            </button>

            <span className="font-medium text-gray-700">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-5 py-2 rounded-lg bg-teal-700 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-teal-800"
            >
              Next
            </button>

          </div>

        </>

      )}

    </main>
  )
}

export default StudentList
