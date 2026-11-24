
function HelpBox() {
  return (
    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
      <h3 className="font-semibold text-blue-900 mb-2">
        Butuh Bantuan?
      </h3>

      <p className="text-sm text-blue-700 mb-3">
        Jika kamu mengalami kesulitan dalam memahami
        materi, jangan ragu untuk menghubungi tim support.
      </p>

      <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg">
        Hubungi Support
      </button>
    </div>
  );
}

export default HelpBox;
