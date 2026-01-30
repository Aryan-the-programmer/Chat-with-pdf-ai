import Documnets from "@/components/Documents"
const Dashboard = () => {
  return (
    <div className="h-full max-w-7xl mx-auto">

      <h1 className="text-3xl p-5 bg-gray-100 font-extralight text-indigo-600">My Documents</h1>

      {/* Documnets 1:21:00 */}
      <Documnets />
    </div>
  )
}

export default Dashboard