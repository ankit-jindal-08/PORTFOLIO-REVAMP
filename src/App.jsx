import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HomePage from './pages/HomePage'
import BlogDetail from './pages/BlogDetail'

export default function App() {
  useEffect(() => {
    // The hero's lazy-loaded Three.js canvas and web fonts can shift page
    // layout after ScrollTrigger's initial position calculations, so
    // refresh once everything has settled.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-base-900">
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#121218',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* <Route path="/blog/:slug" element={<BlogDetail />} /> */}
        </Routes>
      </div>
    </BrowserRouter>
  )
}
