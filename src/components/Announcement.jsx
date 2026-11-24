
function Announcement(props) {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
      <h3 className="font-bold text-yellow-800 mb-2">
        {props.title}
      </h3>

      <p className="text-sm text-yellow-700">
        {props.message}
      </p>
    </div>
  );
}

export default Announcement;
