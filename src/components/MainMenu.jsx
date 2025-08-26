import { NavLink } from 'react-router'
const routes = [
  { path: '/', label: 'Головна' },
  { path: '/dreams', label: 'Заплановані мрії' },
]

export default function MainMenu() {
  return (
    <nav className="bg-gray-900 p-4 shadow-lg">
      <ul className="flex flex-row gap-8 pl-8">
      {routes.map((r) => (
         <li key={r.path}>
        <NavLink
          
          to={r.path}
          className={({ isActive }) =>
                `block px-4 py-2 rounded transition-colors duration-200 text-2xl
                ${
                  isActive
                    ? 'text-white underline underline-offset-8 decoration-2'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`
              }
        >
          {r.label}
        </NavLink>
        </li>
      ))}
      </ul>
    </nav>
  )
}
