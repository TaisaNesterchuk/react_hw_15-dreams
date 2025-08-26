import { useGetDreamsQuery } from '../app/firebaseApi'
import DreamCard from '../components/DreamCard'
import { Link } from 'react-router'

export default function DreamsPage() {
  const { data, isLoading } = useGetDreamsQuery()
  const dreams = data || []

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Список мрій</h2>
        <Link
          to="/dreams/edit"
          className="text-sky-400 border border-sky-400 px-20 py-2 rounded hover:bg-sky-500 hover:text-white text-lg ml-4 transition"
        >
          Додати мрію
        </Link>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-40">
          <p className="text-lg text-gray-500 animate-pulse">Loading...</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {dreams.map((d) => (
            <div
              key={d.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-4 flex flex-col"
            >
              <DreamCard dream={d} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
