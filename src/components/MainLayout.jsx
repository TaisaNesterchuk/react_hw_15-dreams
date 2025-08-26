import { Outlet } from 'react-router'
import MainMenu from './MainMenu'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="w-full">
        <MainMenu />
      </div>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
