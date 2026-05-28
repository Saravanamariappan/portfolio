import Navigation from "./components/Navigation"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Certificates from "./components/Certificates" // Imported Here Bro!
import Contact from "./components/Contact"

function App() {
  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-yellow-400 selection:text-slate-900 antialiased font-sans">
      <Navigation />
      
      <Hero />
      
      {/* 1st Wavy Border (Yellow Bottom) */}
      <div className="w-full bg-white h-16 relative z-10 -mt-1">
        <svg viewBox="0 0 1440 100" fill="none" className="absolute bottom-0 w-full">
          <path d="M0 80C240 20 480 20 720 50C960 80 1200 80 1440 20V100H0V80Z" fill="#FBBF24" />
        </svg>
      </div>

      <About />
      
      {/* 2nd Wavy Border (Yellow Top) */}
      <div className="w-full bg-yellow-400 h-16 relative z-10 -mb-1">
        <svg viewBox="0 0 1440 100" fill="none" className="absolute top-0 w-full transform rotate-180">
          <path d="M0 80C240 20 480 20 720 50C960 80 1200 80 1440 20V100H0V80Z" fill="white" />
        </svg>
      </div>
      
      <Skills />
      <Projects />
      <Certificates /> {/* Placed right before contact section */}
      <Contact />

    </div>
  )
}

export default App