import { useState } from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Interests from './components/Interests'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'
import './App.css'
import GitHubStats from './components/GitHubStats';

function App() {
  return (
    <div className="min-h-screen bg-[#3E2723] text-white">
      {/* Here is my nav bar */}
      <Navbar />
      <main>
        <About />
        <Interests />
        <Skills />
        <Projects />
        <GitHubStats />
      </main>
      <Footer />
    </div>
  )
}

export default App