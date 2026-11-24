import Navbar from './components/Navbar'
import CourseHeader from './components/CourseHeader'
import VideoPlayer from './components/VideoPlayer'
import CourseDescription from './components/CourseDescription'
import LessonList from './components/LessonList'
import HelpBox from './components/HelpBox'
import Footer from './components/Footer'
import Announcement from './components/Announcement'


function App(){
  return(
    <>
    <Navbar />
     <main className="max-w-6xl xl:max-w-[1280px] mx-auto px-4 sm:px-6 xl:px-8 py-6 sm:py-8 xl:py-10 flex-1 w-full">
    
    <CourseHeader />
    
    <Announcement
    title="Informasi Pembelajaran"
    message="Jadwal kelas terbaru sudah tersedia. Silakan periksa jadwal belajar kamu."
    />
    <Announcement
     title="Materi Baru"
    message="Materi JavaScript sudah bisa dipelajari."
    />
    <Announcement
    title="Pengingat"
    message="Jangan lupa menyelesaikan tugas minggu ini."
    />
    

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8">
    <div className="md:col-span-2 space-y-6">
    <VideoPlayer />
    <CourseDescription />
    </div>

    <div className="space-y-4">
    <LessonList />
    <HelpBox />
    </div>
    </div>
    </main>
    <Footer />
    </>

  )
}
export default App