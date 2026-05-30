import { useState, useEffect } from "react";
// Image assets correctly imported from local asset directory layout
import projectImg from "../assets/project.png";
import walletImg from "../assets/wallet.png";

function Projects() {
  // activePageId can be: null (main dashboard), "portal", or "wallet"
  const [activePageId, setActivePageId] = useState(null);

  // Dynamic Scroll Lock Controller & Reset Logic for New Page View
  useEffect(() => {
    if (activePageId) {
      // புதிய தனிப் பக்கம் என்பதால் ஸ்க்ரோலை மேல் பகுதிக்கு கொண்டு செல்கிறது
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activePageId]);

  // ==========================================
  // INNER VIEW 1: STATIC PORTAL MANAGEMENT PAGE
  // ==========================================
  if (activePageId === "portal") {
    return (
      // fixed inset-0 z-50 மூலம் இது முற்றிலும் புதிய தனிப் பக்கமாக (Independent Layer) மாறும்
      <section className="fixed inset-0 w-full h-full bg-[#ca8a04] overflow-y-visible font-sans flex flex-col items-center justify-between pb-0 px-6 md:px-12 lg:px-20 animate-fadeIn z-50">
        {/* TOP COMPONENT: Original Absolute Wave Vector Layer */}
        <div className="absolute top-0 left-0 w-full rotate-180 pointer-events-none transform -translate-y-[1px] z-10">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[70px] md:h-[100px] fill-white">
            <path d="M0,120 C360,0 1080,0 1440,120 L1440,120 L0,120 Z"></path>
          </svg>
        </div>

        {/* CORE DATA CONTAINER */}
        <button
          onClick={() => setActivePageId(null)}
          className="absolute top-4 left-4 z-30 bg-[#78350f] hover:bg-slate-950 text-white font-black text-base md:text-lg uppercase tracking-wider px-10 py-4 rounded-3xl transition-all shadow-md"
        >
          ← Back to Projects
        </button>
        <div className="w-full max-w-6xl mx-auto relative z-20 pt-20 md:pt-24 flex-1 flex flex-col pb-16">
          <div className="flex-1 flex flex-col justify-center">
            <div className="w-full flex flex-col items-start justify-start space-y-6 mb-12 pt-12 md:pt-16">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-tight max-w-4xl">
                Project Portal Management
              </h1>
            </div>

            {/* Clean Independent Grid System (Left text + right image + info below image) */}
            <div className="w-full max-w-6xl mx-auto grid md:grid-cols-12 gap-8 lg:gap-14 items-start px-4 md:px-8 justify-center">

              {/* LEFT COLUMN - Main Description & Features */}
              <div className="md:col-span-6 space-y-8 text-left">
                <p className="text-white font-black text-lg md:text-xl lg:text-2xl leading-relaxed antialiased opacity-95">
                  Developed a centralized system including four core user modules: Student, Guide, Coordinator, and HOD. Students can upload project reports and track progress, while guides can verify reports and allocate marks. Coordinators and HODs can monitor the complete workflow execution seamlessly.
                </p>

                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight">
                    📌 Key System Metrics & Features:
                  </h3>
                  <ul className="space-y-3 pt-1">
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Multi-role login system (Student, Guide, Coordinator, HOD)</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Project report upload and verification management</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Internal mark allocation dashboard panels</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Mentor allocation using Machine Learning algorithms</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Domain-based automated guide matching core engine</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Continuous project progress tracking maps</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* RIGHT COLUMN - Image Display with info below */}
              <div className="md:col-span-6 flex justify-center w-full">
                <div className="w-full max-w-full flex flex-col items-center">
                  <div className="p-2 bg-white rounded-[36px] shadow-2xl border border-white/20 w-full max-w-sm md:max-w-full">
                    <img
                      src={projectImg}
                      alt="Project Portal UI Screen"
                      className="w-full h-auto max-h-[300px] lg:max-h-[360px] object-cover rounded-[28px]"
                    />
                  </div>

                  <div className="w-full mt-8 space-y-6 text-left">
                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight">
                        🧠 Machine Learning Core Framework:
                      </h3>
                      <p className="text-white text-base md:text-lg font-bold leading-relaxed">
                        The project uses Machine Learning for automated team and mentor allocation structures based on cumulative CGPA metrics, faculty experience years, and strategic domain matching techniques.
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-1">
                      <h3 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight">
                        ⚙️ Technologies Stack Engine:
                      </h3>
                      <div className="flex flex-wrap gap-2.5">
                        {['Django', 'MySQL', 'Python', 'Machine Learning', 'HTML', 'CSS'].map((t, idx) => (
                          <span key={idx} className="text-xs md:text-sm font-black text-slate-950 bg-white px-4 py-1.5 rounded-full shadow-md tracking-wide">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ACTION BUTTON */}
          <div className="w-full flex justify-center items-center mt-8 mb-4">
            <a
              href="https://github.com/RaahulKannaK/Project-Portal"
              target="_blank"
              rel="noreferrer"
              className="bg-white hover:bg-slate-950 hover:text-white text-slate-950 font-black text-base md:text-xl px-12 py-4 rounded-3xl transition-all shadow-2xl tracking-wide text-center"
            >
              View Code Repository Setup
            </a>
          </div>
        </div>

        {/* BOTTOM COMPONENT */}
        <div className="w-full pointer-events-none transform translate-y-[1px] z-10 left-0 right-0 block shrink-0 mt-auto">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[70px] md:h-[100px] fill-white block vertical-align-bottom">
            <path d="M0,120 C360,0 1080,0 1440,120 L1440,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>
    );
  }

  // ==========================================
  // INNER VIEW 2: STATIC CAMPUS WALLET PAGE
  // ==========================================
  if (activePageId === "wallet") {
    return (
      <section className="fixed inset-0 w-full h-full bg-[#ca8a04] overflow-y-visible font-sans flex flex-col items-center justify-between pb-0 px-6 md:px-12 lg:px-20 animate-fadeIn z-50">
        {/* TOP COMPONENT */}
        <div className="absolute top-0 left-0 w-full rotate-180 pointer-events-none transform -translate-y-[1px] z-10">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[70px] md:h-[100px] fill-white">
            <path d="M0,120 C360,0 1080,0 1440,120 L1440,120 L0,120 Z"></path>
          </svg>
        </div>

        {/* CORE DATA CONTAINER */}
        <button
          onClick={() => setActivePageId(null)}
          className="absolute top-4 left-4 z-30 bg-[#78350f] hover:bg-slate-950 text-white font-black text-base md:text-lg uppercase tracking-wider px-10 py-4 rounded-3xl transition-all shadow-md"
        >
          ← Back to Projects
        </button>
        <div className="w-full max-w-6xl mx-auto relative z-20 pt-20 md:pt-24 flex-1 flex flex-col pb-16">
          <div className="flex-1 flex flex-col justify-center">
            <div className="w-full flex flex-col items-start justify-start space-y-6 mb-12 pt-12 md:pt-16">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-tight max-w-4xl">
                Tokenized Campus Wallet System
              </h1>
            </div>

            {/* Clean Independent Grid System (Left text + right image + info below image) */}
            <div className="w-full max-w-6xl mx-auto grid md:grid-cols-12 gap-8 lg:gap-14 items-start px-4 md:px-8 justify-center">

              {/* LEFT COLUMN */}
              <div className="md:col-span-6 space-y-8 text-left">
                <p className="text-white font-black text-lg md:text-xl lg:text-2xl leading-relaxed antialiased opacity-95">
                  A blockchain-based campus wallet system developed for secure and cashless college transactions. Students can use digital tokens for payments inside the campus such as canteen, events, and other services. The project focuses on security, transparency, and easy digital payments using blockchain technology.
                </p>

                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight">
                    📌 Key System Metrics & Features:
                  </h3>
                  <ul className="space-y-3 pt-1">
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Secure and decentralized token transaction model</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Cashless ecosystem operations for campus canteens</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Token allocations for cultural events and registration desks</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Immutable smart contract transaction histories</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Transparent verification ledger for institutional audits</span>
                    </li>
                    <li className="flex items-start gap-3 text-base md:text-lg text-white font-bold leading-snug">
                      <span className="text-slate-950 font-black text-xl leading-none shrink-0 mt-0.5">✔</span>
                      <span>Instant digital payment wallet terminal gateways</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="md:col-span-6 flex justify-center w-full">
                <div className="w-full max-w-full flex flex-col items-center">
                  <div className="p-2 bg-white rounded-[36px] shadow-2xl border border-white/20 w-full max-w-sm md:max-w-full">
                    <img
                      src={walletImg}
                      alt="Campus Wallet UI Screen"
                      className="w-full h-auto max-h-[300px] lg:max-h-[360px] object-cover rounded-[28px]"
                    />
                  </div>

                  <div className="w-full mt-8 space-y-6 text-left">
                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight">
                        🧠 Machine Learning Core Framework:
                      </h3>
                      <p className="text-white text-base md:text-lg font-bold leading-relaxed">
                        The project uses Machine Learning for automated team and mentor allocation structures based on cumulative CGPA metrics, faculty experience years, and strategic domain matching techniques.
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-1">
                      <h3 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight">
                        ⚙️ Technologies Stack Engine:
                      </h3>
                      <div className="flex flex-wrap gap-2.5">
                        {["React", "Node.js", "Express.js", "MySQL", "Solidity", "Hardhat"].map((t, idx) => (
                          <span key={idx} className="text-xs md:text-sm font-black text-slate-950 bg-white px-4 py-1.5 rounded-full shadow-md tracking-wide">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ACTION BUTTON */}
          <div className="w-full flex justify-center items-center mt-8 mb-4">
            <a
              href="https://github.com/Saravanamariappan/College-wallet-system"
              target="_blank"
              rel="noreferrer"
              className="bg-white hover:bg-slate-950 hover:text-white text-slate-950 font-black text-base md:text-xl px-12 py-4 rounded-3xl transition-all shadow-2xl tracking-wide text-center"
            >
              View Code Repository Setup
            </a>
          </div>
        </div>

        {/* BOTTOM COMPONENT */}
        <div className="w-full pointer-events-none transform translate-y-[1px] z-10 left-0 right-0 block shrink-0 mt-auto">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[70px] md:h-[100px] fill-white block vertical-align-bottom">
            <path d="M0,40 C320,120 720,0 1120,100 C1280,140 1360,80 1440,60 L1440,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>
    );
  }

  // ==========================================
  // OUTSIDE VIEW: MAIN SELECTION DASHBOARD
  // ==========================================
  return (
    <section
      id="projects"
      className="relative bg-[#ca8a04] min-h-screen w-full overflow-hidden font-sans flex flex-col justify-center py-0 animate-fadeIn"
    >
      {/* TOP COMPONENT */}
      <div className="absolute top-0 left-0 w-full rotate-180 pointer-events-none transform -translate-y-[1px] z-10">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[70px] md:h-[100px] fill-white">
          <path d="M0,120 C360,0 1080,0 1440,120 L1440,120 L0,120 Z"></path>
        </svg>
      </div>

      {/* CONTENT MATRIX FRAME */}
      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 flex flex-col relative z-20 py-16 flex-1 justify-center items-center">
        <div className="grid md:grid-cols-12 gap-10 items-center w-full">

          {/* LEFT SIDE BLOCK */}
          <div className="md:col-span-6 flex flex-col justify-center text-center space-y-6 items-center">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-950 tracking-tight leading-none uppercase">
              Featured Projects
            </h2>
            <p className="text-amber-950 font-black text-xl md:text-2xl lg:text-3xl max-w-xl leading-relaxed antialiased">
              Academic code deployments built cleanly during my computer engineering core timeline schedule.
            </p>
          </div>

          {/* RIGHT SIDE BLOCK */}
          <div className="md:col-span-6 flex justify-center items-center w-full px-2">
            <div className="bg-white w-full max-w-lg min-h-[320px] rounded-[48px] shadow-2xl px-6 md:px-10 py-10 flex flex-col justify-center items-center border border-amber-900/10">
              <div className="flex flex-col gap-y-6 w-full max-w-md mx-auto items-center">

                {/* Button 1: Portal */}
                <button
                  onClick={() => setActivePageId("portal")}
                  className="w-full bg-[#ca8a04] hover:bg-amber-500 text-slate-950 rounded-2xl p-5 md:p-6 border-b-4 border-amber-700 shadow-md transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 active:border-b-0 text-left flex items-start gap-4"
                >
                  <div className="text-2xl md:text-3xl bg-white/20 p-2 md:p-2.5 rounded-xl shadow-inner flex items-center justify-center shrink-0">
                    📁
                  </div>
                  <div className="flex flex-col justify-center w-full min-w-0">
                    <span className="font-black text-lg md:text-xl tracking-tight block truncate leading-tight">
                      Project Portal Management
                    </span>
                    <span className="text-amber-950/90 font-bold text-xs md:text-sm block pt-2 leading-relaxed">
                      A web-based Project Management System developed for final year students to manage project workflows efficiently.
                    </span>
                  </div>
                </button>

                {/* Button 2: Wallet */}
                <button
                  onClick={() => setActivePageId("wallet")}
                  className="w-full bg-[#ca8a04] hover:bg-amber-500 text-slate-950 rounded-2xl p-5 md:p-6 border-b-4 border-amber-700 shadow-md transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 active:border-b-0 text-left flex items-start gap-4"
                >
                  <div className="text-2xl md:text-3xl bg-white/20 p-2 md:p-2.5 rounded-xl shadow-inner flex items-center justify-center shrink-0">
                    💳
                  </div>
                  <div className="flex flex-col justify-center w-full min-w-0">
                    <span className="font-black text-lg md:text-xl tracking-tight block truncate leading-tight">
                      Tokenized Campus Wallet System
                    </span>
                    <span className="text-amber-950/90 font-bold text-xs md:text-sm block pt-2 leading-relaxed">
                      A blockchain-based campus wallet system developed for secure and cashless college transactions.
                    </span>
                  </div>
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM COMPONENT */}
      <div className="w-full pointer-events-none transform translate-y-[1px] z-10 left-0 right-0 block mt-auto">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[70px] md:h-[100px] fill-white block vertical-align-bottom">
          <path d="M0,40 C320,120 720,0 1120,100 C1280,140 1360,80 1440,60 L1440,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}

export default Projects;
