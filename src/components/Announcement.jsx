
function Announcement({ title, message, type = 'info' }) {

  const styles = {
    info: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-red-50 border-red-200 text-red-800',
  }

  return (
    <div className={`border rounded-xl p-4 mb-6 ${styles[type]}`}>
      <h3 className="font-bold mb-2">
        {title}
      </h3>

      <p className="text-sm">
        {message}
      </p>
    </div>
  )
}

export default Announcement
