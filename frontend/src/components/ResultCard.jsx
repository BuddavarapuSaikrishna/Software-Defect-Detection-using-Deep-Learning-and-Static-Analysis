export default function ResultCard() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Analysis Result</h2>

      <div className="mb-4">
        <span className="text-red-600 font-bold text-lg">❌ Defective</span>
        <p className="text-gray-600">Probability: 0.82</p>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold mb-2">Static Metrics</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>LOC: 450</li>
          <li>Cyclomatic Complexity: 18</li>
          <li>Nesting Depth: 6</li>
        </ul>
      </div>
    </div>
  )
}
