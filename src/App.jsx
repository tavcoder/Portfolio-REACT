/*app.jsx*/
import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route , Navigate} from 'react-router'
import { LoadingFallback } from './components/ui/feedback/LoadingFallback.jsx'
import { AppLayout } from './components/appLayout/AppLayout.jsx'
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
          <Route index element={<Navigate to="/home" replace />} />
          <Route element={<AppLayout />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/studies" element={<StudiesPage />} />
            <Route path="/proyectos/comparador-averias" element={<ComingSoonPage feature="Settings" />} />
          </Route>
          <Route path="*" element={<p>404-Page Not Found</p>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
