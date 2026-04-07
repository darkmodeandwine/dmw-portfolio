import { useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Home from './pages/Home'
import Work from './pages/Work'
import CaseStudySCM from './pages/CaseStudySCM'
import CaseStudyCarePool from './pages/CaseStudyCarePool'
import CaseStudyHolman from './pages/CaseStudyHolman'
import DesignToCode from './pages/DesignToCode'
import About from './pages/About'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/scm" element={<CaseStudySCM />} />
        <Route path="/work/carepool" element={<CaseStudyCarePool />} />
        <Route path="/work/holman" element={<CaseStudyHolman />} />
        <Route path="/design-to-code" element={<DesignToCode />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <Nav />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
