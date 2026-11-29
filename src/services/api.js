
const BASE_URL = 'https://dummyjson.com'

// Mengambil daftar siswa dengan pagination
export async function getUsers(limit = 10, skip = 0) {
  const response = await fetch(
    `${BASE_URL}/users?limit=${limit}&skip=${skip}`
  )

  if (!response.ok) {
    throw new Error('Gagal mengambil data siswa')
  }

  return await response.json()
}

// Mengambil detail satu siswa
export async function getUserById(id) {
  const response = await fetch(`${BASE_URL}/users/${id}`)

  if (!response.ok) {
    throw new Error('Gagal mengambil detail siswa')
  }

  return await response.json()
}

