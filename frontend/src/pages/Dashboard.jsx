import UploadCard from '../components/UploadCard'
import ResultCard from '../components/ResultCard'
import Navbar from '../components/Navbar'
import { MetricsCard } from '../components/MetricsCard'

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="p-10 bg-gray-100 min-h-screen grid grid-cols-1 md:grid-cols-2 gap-6">
        <UploadCard />
        <ResultCard />
      </div>
    </>
  )
}
