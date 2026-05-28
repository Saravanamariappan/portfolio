function Skills() {
  const skillSets = [
    { name: "Blockchain", icon: "⛓️" },
    { name: "ReactJS", icon: "⚛️" },
    { name: "NodeJS", icon: "🟢" },
    { name: "Django", icon: "🎸" },
    { name: "Python", icon: "🐍" },
    { name: "C Language", icon: "💻" },
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "MySQL", icon: "🐬" }
  ]

  return (
    <section 
      id="skills" 
      className="relative bg-[#ca8a04] min-h-screen w-full overflow-hidden font-sans flex items-center justify-center py-24 md:py-32"
    >
      {/* Main Layout Grid */}
      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 items-center relative z-10 mt-10">
        
        {/* LEFT SIDE - Content */}
        <div className="md:col-span-5 flex flex-col justify-center space-y-6 text-center md:text-left">
          <h2 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tight leading-none">
            Skills & <br />
            <span className="text-white drop-shadow-md">Tech Stack</span>
          </h2>
          
          <p className="text-slate-950 font-bold text-xl md:text-2xl max-w-xl leading-relaxed">
            Expertise across modern frontend frameworks, structured backend databases, 
            node environment clusters, and decentralized ledger verification stacks.
          </p>
        </div>

        {/* RIGHT SIDE - Big White Box with Custom Internal Padding */}
        <div className="md:col-span-7 flex justify-center items-center w-full px-4">
          
          {/* Main White Box Card */}
          {/* px-8 md:px-16 py-10 md:py-20 sethuruken -> Ithu thaan neenga arrows-la kaatuna maari corner lines-la irunthu ulla irukura content-a nalla ulla thalli periya gap-a tharum */}
          <div className="bg-white w-full max-w-3xl rounded-[48px] shadow-2xl px-8 md:px-16 py-10 md:py-20 flex flex-col justify-center mx-auto">
            
            {/* Inner Bordered Frame (Optional: If you want double box, keep this. If not, it creates a clean second layer) */}
            <div className="border-2 border-slate-100 rounded-[36px] p-6 md:p-10 flex flex-col items-center w-full">
              
              {/* Skills Grid - Gap between internal skill cards is also optimized (gap-x-8 gap-y-12) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 justify-center items-center w-full">
                {skillSets.map((skill, idx) => (
                  <div 
                    key={idx} 
                    className="bg-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col items-center justify-center space-y-4 hover:border-[#ca8a04] hover:bg-white transition-all duration-300 transform hover:-translate-y-1 shadow-md w-full mx-auto"
                  >
                    {/* Big Icon */}
                    <div className="text-4xl filter drop-shadow-sm text-center">
                      {skill.icon}
                    </div>
                    {/* Bold centered skill text */}
                    <span className="text-slate-900 font-black text-sm md:text-base tracking-wide text-center block w-full truncate">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Bottom Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none" 
          className="w-full h-[70px] md:h-[100px] fill-[#b45309]"
        >
          <path d="M0,40 C320,120 720,0 1120,100 C1280,140 1360,80 1440,60 L1440,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default Skills