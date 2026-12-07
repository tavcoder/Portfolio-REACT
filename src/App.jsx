/*app.jsx*/
import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { LoadingFallback } from './components/ui/feedback/LoadingFallback.jsx'
import { Layout } from './components/routing/Layout.jsx'
import './App.css'

// Lazy load de páginas que usan Layout
const HomePage = lazy(() => import('./pages/homePage/HomePage.jsx'));
const AboutPage = lazy(() => import('./pages/aboutPage/AboutPage.jsx'));
const ProjectsPage = lazy(() => import('./pages/projectsPage/ProjectsPage.jsx'));
const StudiesPage = lazy(() => import('./pages/studiesPage/StudiesPage.jsx'));
const ComingSoonPage = lazy(() => import('./pages/ComingSoonPage.jsx'));


function App() {


  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/studies" element={<StudiesPage />} />
            <Route path="/settings" element={<ComingSoonPage feature="Settings" />} />
          </Route>
          <Route path="*" element={<p>404-Page Not Found</p>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
