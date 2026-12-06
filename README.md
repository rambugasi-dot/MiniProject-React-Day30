# DibiEdu LMS – React Mini Project

**Link Deployment:** https://miniproject-react-day30.netlify.app/

**Link GitHub:** https://github.com/rambugasi-dot/MiniProject-React-Day30.git

## 1. Project Overview

DibiEdu LMS merupakan aplikasi frontend Learning Management System (LMS) sederhana yang dikembangkan menggunakan React.js.

Project ini dibuat sebagai bagian dari Assignment Mini Project pada program Full Stack Web Development Bootcamp.

Aplikasi menggunakan DummyJSON sebagai sumber data API untuk menampilkan daftar siswa dan detail informasi siswa.

Pengembangan project berfokus pada implementasi React, integrasi API, routing, pagination, component-based UI, dan responsive design.

## 2. Assignment Scope

Pengerjaan assignment ini mengikuti arahan dan batasan yang diberikan oleh mentor.

**Milestone yang dikerjakan:**
- Milestone 1 – API Integration CRUD.
- Milestone 3 – Styling UI.

**Milestone 2 – React Authentication and Authorization (Bonus) tidak dikerjakan.**

Sesuai arahan mentor, pengerjaan project pada tahap ini cukup mencakup Milestone 1 dan Milestone 3. Oleh karena itu, implementasi authentication, register, login, dan protected routes yang termasuk dalam Milestone 2 tidak menjadi bagian dari ruang lingkup pengerjaan.

## 3. Technologies & Libraries

Teknologi dan library yang digunakan:

| Technology | Description |
|---|---|
| React.js | Frontend library untuk membangun UI berbasis komponen |
| React DOM | Merender komponen React ke halaman browser |
| Vite | Development server dan build tool |
| Tailwind CSS | Styling dan responsive design |
| React Router DOM | Navigasi dan routing antarhalaman |
| JavaScript | Bahasa pemrograman utama |
| DummyJSON API | Sumber data siswa |
| Oxlint | Pemeriksaan kualitas kode |

## 4. API Integration

API yang digunakan adalah DummyJSON.

Documentation: https://dummyjson.com/docs

Base URL:

`https://dummyjson.com`

Endpoint utama yang digunakan:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Mengambil daftar siswa |
| GET | `/users/:id` | Mengambil detail siswa berdasarkan ID |

Integrasi API dilakukan menggunakan JavaScript Fetch API dan fungsi asynchronous.

## 5. Main Features

### Dashboard
- Menampilkan informasi kursus.
- Menampilkan informasi pembelajaran.
- Menampilkan thumbnail video pembelajaran.
- Menampilkan rangkuman materi.
- Menampilkan daftar materi kursus.
- Menampilkan informasi progres pembelajaran.

### Student List
- Menampilkan daftar siswa dari DummyJSON API.
- Menampilkan informasi dasar siswa.
- Menampilkan data menggunakan reusable component.
- Mengimplementasikan pagination.

### Student Detail
- Menampilkan detail informasi siswa berdasarkan ID.
- Mengambil data secara dinamis dari DummyJSON API.
- Menyediakan navigasi kembali ke daftar siswa.

### Navigation
- Menggunakan React Router DOM.
- Menyediakan navigasi antarhalaman aplikasi.

## 6. React-Oriented Styling

Styling aplikasi mengikuti pendekatan component-based UI sesuai requirement Milestone 3.

Implementasi meliputi:

- **Component-Based UI:** membagi tampilan menjadi komponen React yang memiliki tanggung jawab masing-masing.
- **Reusable Components:** menggunakan komponen seperti Announcement, LessonCard, dan komponen lainnya agar dapat digunakan kembali.
- **Props:** mengirimkan data antar-komponen.
- **Dynamic Styling:** menerapkan conditional class berdasarkan props, seperti status active dan inactive.
- **Conditional Rendering:** menampilkan elemen berdasarkan kondisi tertentu.
- **Dynamic Rendering:** menampilkan daftar materi dan data siswa berdasarkan data yang tersedia.

## 7. Responsive Design

Aplikasi dikembangkan menggunakan Tailwind CSS dengan pendekatan responsive design.

Tampilan disesuaikan untuk:
- Desktop
- Tablet
- Mobile

Pengujian responsive dilakukan menggunakan Chrome DevTools Device Toolbar untuk memastikan layout tetap rapi dan tidak mengalami horizontal overflow yang tidak diperlukan.

## 8. Project Structure

Struktur utama project:

```text
src/
├── assets/
├── components/
│   ├── Announcement.jsx
│   ├── CourseDescription.jsx
│   ├── CourseHeader.jsx
│   ├── Footer.jsx
│   ├── HelpBox.jsx
│   ├── LessonCard.jsx
│   ├── LessonList.jsx
│   ├── Navbar.jsx
│   ├── StudentCard.jsx
│   └── VideoPlayer.jsx
├── context/
├── pages/
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── StudentDetail.jsx
│   └── StudentList.jsx
├── services/
│   └── api.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```




