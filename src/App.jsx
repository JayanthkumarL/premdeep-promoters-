import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CategoryPage } from './pages/CategoryPage'
import { DevStyleSheet } from './pages/DevStyleSheet'
import { HomePage } from './pages/HomePage'
import { ProjectPage } from './pages/ProjectPage'
import { scrollToElement } from './utils/scroll'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '')
      const timer = window.setTimeout(() => {
        scrollToElement(targetId)
      }, 0)
      return () => window.clearTimeout(timer)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        {import.meta.env.DEV && <Route path="/dev" element={<DevStyleSheet />} />}
        <Route path="/" element={<HomePage />} />
        <Route path="/farm-houses" element={<CategoryPage slug="farm-houses" />} />
        <Route path="/commercial" element={<CategoryPage slug="commercial" />} />
        <Route path="/layouts" element={<CategoryPage slug="layouts" />} />
        <Route
          path="/future-development"
          element={<CategoryPage slug="future-development" />}
        />
        <Route
          path="/srinivas-reddy-complex"
          element={<CategoryPage slug="srinivas-reddy-complex" />}
        />
        <Route
          path="/projects/farm-house-development"
          element={<ProjectPage slug="farm-house-development" />}
        />
        <Route
          path="/projects/sai-arcade"
          element={<ProjectPage slug="sai-arcade" />}
        />
        <Route
          path="/projects/sathya-sai-baba-layout"
          element={<ProjectPage slug="sathya-sai-baba-layout" />}
        />
        <Route
          path="/projects/prashanthinikethana-layout"
          element={<ProjectPage slug="prashanthinikethana-layout" />}
        />
        <Route
          path="/projects/narsapura-layout"
          element={<ProjectPage slug="narsapura-layout" />}
        />
        <Route
          path="/projects/srinivas-reddy-complex"
          element={<ProjectPage slug="srinivas-reddy-complex" />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
