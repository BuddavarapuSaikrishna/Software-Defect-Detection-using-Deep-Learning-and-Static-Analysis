export function MetricsCard() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
      <h3 className="font-semibold mb-4">Static Code Metrics</h3>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex justify-between bg-blue-50 p-3 rounded">Lines of Code <b>153</b></div>
        <div className="flex justify-between bg-blue-50 p-3 rounded">Cyclomatic <b>8</b></div>
        <div className="flex justify-between bg-blue-50 p-3 rounded">Class Methods <b>9</b></div>
        <div className="flex justify-between bg-blue-50 p-3 rounded">Nesting Depth <b>3</b></div>
      </div>
    </div>
  )
}