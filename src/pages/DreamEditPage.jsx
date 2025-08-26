import { useParams, useNavigate } from 'react-router'
import { useState, useEffect } from 'react'
import {
  useAddDreamMutation,
  useGetDreamByIdQuery,
  useUpdateDreamMutation,
} from '../app/firebaseApi'

export default function DreamEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isNew = !id
  const { data } = useGetDreamByIdQuery(id, { skip: isNew })
  const [text, setText] = useState('')
  const [year, setYear] = useState('')
  const [friend, setFriend] = useState('')
  const [addDream] = useAddDreamMutation()
  const [updateDream] = useUpdateDreamMutation()

  useEffect(() => {
    if (data) {
      setText(data.text)
      setYear(data.year)
      setFriend(data.friend)
    }
  }, [data])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isNew) await addDream({ text, year, friend })
    else await updateDream({ id, data: { text, year, friend } })
    navigate('/dreams')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 max-w-lg mx-auto mt-10 bg-white rounded-2xl shadow-lg p-8"
    >
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        {isNew ? 'Додати' : 'Змінити'} мрію
      </h2>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Текст"
        className="border border-gray-300 rounded-lg p-3 w-full text-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />
      <input
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Рік"
        className="border border-gray-300 rounded-lg p-3 w-full text-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />
      <input
        value={friend}
        onChange={(e) => setFriend(e.target.value)}
        placeholder="Друг"
        className="border border-gray-300 rounded-lg p-3 w-full text-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />
      <button
        type="submit"
        className="text-amber-600 border border-amber-600 px-20 py-2 rounded hover:bg-amber-600 hover:text-white font-semibold px-6 py-3 rounded-lg w-full transition"
      >
        Зберегти
      </button>
      <button
        className="text-emerald-600 border border-emerald-600 px-20 py-2 rounded hover:bg-emerald-600 hover:text-white font-semibold px-6 py-3 rounded-lg w-full transition"
        type="button"
        onClick={() => navigate('/dreams')}
      >
        Назад
      </button>
    </form>
  )
}
