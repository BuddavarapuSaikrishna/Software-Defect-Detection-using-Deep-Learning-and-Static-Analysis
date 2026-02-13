
import Navbar from '../components/Navbar'
import {Link} from 'react-router-dom'

export default function Home(){

    return(

    <div className = "min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 text-white">
            <Navbar/>

        {/*main section */}
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Content */}
            <div>
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                    Improving Software Defect Detection
                </h1>

                <p className="text-lg text-blue-100 mb-8">
                    A deep learning–based system that predicts defect-prone software files
                    using static code analysis and advanced neural network models.
                </p>

                <div className="flex space-x-4">
                    <Link to="/dashboard" className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition">Go to Dashboard</Link>

                    <a href="#features" className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition">Learn More</a>
                </div>
            </div>

            {/* Right Illustration Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl">
                <h3 className="text-xl font-semibold mb-4">Key Capabilities</h3>
                <ul className="space-y-3 text-blue-100">
                    <li>✔ Static Code Metrics Extraction</li>
                    <li>✔ Deep Learning Defect Prediction</li>
                    <li>✔ File-wise Risk Analysis</li>
                    <li>✔ Interactive Dashboard</li>
                    <li>✔ Java & Python Support</li>
                </ul>
            </div>
      </div>

        {/*Features Section */}
       <div id="features" className="bg-white text-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why This System?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg mb-2">Static Analysis</h3>
              <p className="text-sm text-gray-600">
                Extracts code-level metrics like LOC, cyclomatic complexity,
                and nesting depth to assess software quality.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg mb-2">Deep Learning</h3>
              <p className="text-sm text-gray-600">
                Uses CNN, LSTM, GNN, and Transformer-based models to learn
                defect patterns from historical data.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg mb-2">Practical Insights</h3>
              <p className="text-sm text-gray-600">
                Highlights defect-prone files and risky code regions to help
                developers improve software quality.
              </p>
            </div>
          </div>
        </div>
        </div>
        <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        © 2026 Software Defect Detection | Final Year Project
      </footer>
            
    </div>
    )
}