import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import ProjectPage from './pages/ProjectPage'
import PostPage from './pages/PostPage'
import TalanoaPage from './pages/TalanoaPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/portfolio/:id" element={<ProjectPage />} />
      <Route path="/post/:slug" element={<PostPage />} />
      <Route path="/talanoa" element={<TalanoaPage />} />
    </Routes>
  )
}
