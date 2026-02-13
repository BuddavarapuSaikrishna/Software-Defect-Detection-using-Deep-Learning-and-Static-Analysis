export default function UploadCard() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Upload Source Code</h2>

      <input
        type="file"
        accept=".zip"
        className="w-full border p-2 rounded mb-4"
      />

      <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
        Analyze Code
      </button>

      <p className="text-sm text-gray-500 mt-3">
        Supported formats: Java, Python (ZIP)
      </p>
    </div>
  )
}
