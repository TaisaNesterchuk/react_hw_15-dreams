import { Link } from 'react-router'
import { useDeleteDreamMutation } from '../app/firebaseApi'

export default function DreamCard({ dream }) {
  const [deleteDream] = useDeleteDreamMutation()

  return (
    <div className="flex flex-row h-full border border-gray-200 rounded-xl p-5 bg-gradient-to-br from-white to-gray-50 shadow hover:shadow-lg transition-shadow duration-200 items-start">
      <div className="flex flex-col flex-1">
        <p className="mb-4 text-black text-lg">
          Опис мрії:
          <span className="font-semibold text-black text-2xl"> {dream.text}</span>
        </p>
        <p className="mb-4 text-black text-lg">
          Бажаний рік реалізації мрії:
          <span className="font-semibold text-black text-2xl"> {dream.year} рік</span>
        </p>
        <p className="mb-4 text-black text-lg">
          Ім'я друга, з яким хочеться реалізувати мрію:
          <span className="font-semibold text-black text-2xl"> {dream.friend}</span>
        </p>
      </div>
      <div className="flex flex-col gap-2 ml-6 mt-6">
        <Link
          to={`/dreams/edit/${dream.id}`}
          className="flex items-center justify-center text-emerald-600 border border-emerald-600 px-20 py-2 rounded hover:bg-emerald-600 hover:text-white text-lg ml-4 transition"
        >
          Змінити
        </Link>
        <button
          onClick={() => deleteDream(dream.id)}
          className="text-amber-600 border border-amber-600 px-20 py-2 rounded hover:bg-amber-600 hover:text-white text-lg ml-4 transition"
        >
          Видалити
        </button>
      </div>
    </div>
  )
}
