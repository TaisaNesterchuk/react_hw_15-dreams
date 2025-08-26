import { createBrowserRouter } from 'react-router'
import MainLayout from '../components/MainLayout'
import HomePage from '../pages/HomePage'
import DreamsPage from '../pages/DreamsPage'
import DreamEditPage from '../pages/DreamEditPage'
import PageNotFound from '../pages/PageNotFound'

const routes = [
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'dreams', Component: DreamsPage },
      { path: 'dreams/edit/:id?', Component: DreamEditPage },
      { path: '*', Component: PageNotFound },
    ],
  },
]

export const router = createBrowserRouter(routes)
