import resumePDF from "../assets/SaravanamariappanMResume (10).pdf"

function About() {
  return (
    <section
      id="about"
      className="relative bg-[#eab308] min-h-screen w-full overflow-hidden font-sans flex items-center justify-center py-24 md:py-32"
    >
      {/* Main Content */}
      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 items-center relative z-10 mt-10">
        
        {/* Left Side (Unchanged structural layout, only button customized) */}
        <div className="md:col-span-5 flex flex-col justify-center space-y-6">
          {/* Heading */}
          <h2 className="text-5xl md:text-6xl font-black text-slate-950 leading-none tracking-tight">
            About Me
          </h2>

          {/* Sub Heading */}
          <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-snug max-w-lg">
            Aspiring Software Developer & Computer Science Student
          </h3>

          {/* Description */}
          <p className="text-base md:text-lg text-slate-950 leading-relaxed font-semibold max-w-xl">
            I am a dedicated Computer Science and Engineering student with an
            intermediate understanding of web development, Python, and backend
            systems. Eager to explore new technologies and build practical,
            secure problem-solving solutions.
          </p>

          {/* Button Section - Shifted Right & Size Increased */}
          <div className="pt-4 flex justify-start md:justify-start">
            <a
              href={resumePDF}
              target="_blank"
              rel="noreferrer"
              className="portfolio-btn portfolio-btn-dark text-lg md:text-xl px-14 py-5 ml-0 md:ml-10"
            >
              View Full Resume
            </a>
          </div>
        </div>

        {/* Right Side (Kept exact same double-box card design) */}
        <div className="md:col-span-7 flex justify-center items-center">
          
          {/* Outer White Box with Border Radius */}
          <div
            className="bg-white w-full max-w-4xl rounded-[42px] shadow-2xl p-4 md:p-6 overflow-hidden flex flex-col justify-center"
          >
            
            {/* Inner Bordered Box */}
            <div className="border-2 border-slate-100 rounded-[32px] px-6 md:px-10 py-10 md:py-12 flex flex-col items-center text-center">
              
              {/* Title */}
              <h4 className="text-xl md:text-2xl font-black uppercase tracking-[0.12em] text-blue-600 pb-2">
                Education & Core Focus Details
              </h4>
              
              <div className="w-full space-y-8 mt-6">
                
                {/* Institution */}
                <div className="space-y-2">
                  <h5 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight break-words">
                    KGISL Institute of Technology
                  </h5>
                  <p className="text-slate-600 text-base md:text-lg font-medium">
                    Bachelor of Engineering (B.E.)
                  </p>
                </div>

                {/* Interests Matrix Title */}
                <div className="pt-4">
                  <span className="text-slate-800 text-lg md:text-xl font-black uppercase tracking-wide block mb-2">
                    Interests Matrix
                  </span>
                  {/* Interests Description */}
                  <p className="text-slate-600 text-base md:text-lg font-medium">
                    Web Development • Backend Systems • Predictive Models • Data Exploration
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-[70px] md:h-[100px] fill-[#ca8a04]"
        >
          <path d="M0,40 C320,120 720,0 1120,100 C1280,140 1360,80 1440,60 L1440,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default About