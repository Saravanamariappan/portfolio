import profile from "../assets/profile.jpg"

function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#f59e0b] flex flex-col justify-between px-6 md:px-16 min-h-[95vh] w-full"
    >
      {/* Container to handle perfect vertical and horizontal centering */}
      <div className="flex-grow flex items-center justify-center w-full py-12 md:py-20">
        <div className="max-w-5xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center justify-center text-center md:text-left">

          {/* Content Section */}
          <div className="space-y-6 flex flex-col items-center text-center justify-center w-full">
            <h1 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tight leading-none text-center">
              Hi, I'm <br />
              <span className="text-white drop-shadow-md">
                Saravanamariappan
              </span>
            </h1>

            <p className="text-slate-950 font-bold text-xl md:text-2xl max-w-xl leading-relaxed text-center mx-auto">
              Passionate about Blockchain Technology, Full Stack Development,
              and building secure modern web applications.
            </p>

            {/* BUTTON SECTION: Increased gap from text (pt-8) */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-8 w-full">
              
              {/* Big GitHub Button */}
              <a
                href="https://github.com/Saravanamariappan"
                target="_blank"
                rel="noreferrer"
                className="portfolio-btn portfolio-btn-dark text-xl md:text-2xl px-16 py-5 min-w-[220px]"
              >
                GitHub
              </a>

              {/* Big LinkedIn Button */}
              <a
                href="https://www.linkedin.com/in/saravana-mariappan-64b993351/"
                target="_blank"
                rel="noreferrer"
                className="portfolio-btn portfolio-btn-light text-xl md:text-2xl px-16 py-5 min-w-[220px]"
              >
                LinkedIn
              </a>

            </div>
          </div>

          {/* Image Section (Unchanged) */}
          <div className="flex justify-center items-center w-full">
            <div className="relative p-3 bg-white/20 backdrop-blur-md rounded-[48px] shadow-2xl mx-auto">
              <img
                src={profile}
                alt="Saravanamariappan"
                className="w-[300px] md:w-[360px] h-[380px] md:h-[440px] object-cover rounded-[36px] border-4 border-white shadow-xl mx-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider (Unchanged) */}
      <div className="w-full block left-0 right-0 m-0 p-0">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[80px] md:h-[120px] fill-[#eab308] block"
        >
          <path d="M0,32C480,128,960,0,1440,64L1440,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default Hero