

// Local Relative Path System Imports for PDF Credentials Layout
import pdfBlockchain360 from "../assets/cirtificate/BLOCKCHAIN 360.pdf";
import pdfPlatforms from "../assets/cirtificate/Blockchain Platforms.pdf";
import pdfDapps from "../assets/cirtificate/Decentralized Applications (Dapps).pdf";
import pdfFoundations from "../assets/cirtificate/Foundations and Use Cases.pdf";
import pdfFinancial from "../assets/cirtificate/Introduction to Blockchain for Financial Services.pdf";
import pdfMangoDB from "../assets/cirtificate/mangodb.pdf";
import pdfSmartContract from "../assets/cirtificate/Smart Contract.pdf";

function Certificates() {
  const certifications = [
    {
      title: "MongoDB Basics for Students",
      date: "04 AUG 2025",
      pdfFile: pdfMangoDB,
      icon: "🍃"
    },
    {
      title: "Blockchain 360: A State of the Art for Professionals",
      date: "Dec 29, 2025",
      pdfFile: pdfBlockchain360,
      icon: "⛓️"
    },
    {
      title: "Blockchain Platforms",
      date: "Dec 31, 2025",
      pdfFile: pdfPlatforms,
      icon: "🌐"
    },
    {
      title: "Decentralized Applications (Dapps)",
      date: "Dec 31, 2025",
      pdfFile: pdfDapps,
      icon: "💎"
    },
    {
      title: "Blockchain: Foundations and Use Cases",
      date: "Sep 26, 2025",
      pdfFile: pdfFoundations,
      icon: "🧠"
    },
    {
      title: "Introduction to Blockchain for Financial Services",
      date: "Jan 19, 2026",
      pdfFile: pdfFinancial,
      icon: "📊"
    },
    {
      title: "Smart Contracts",
      date: "Oct 10, 2025",
      pdfFile: pdfSmartContract,
      icon: "📜"
    }
  ];

  // Explicit allocation matching layout schema (First Row: 4 Items, Second Row: 3 Items)
  const firstRowItems = certifications.slice(0, 4);
  const secondRowItems = certifications.slice(4, 7);

  return (
    <section 
      id="certificates" 
      // Changed justify-start to justify-center to automatically push content down towards the center/bottom on larger screens
      className="relative bg-[#ca8a04] pt-[16rem] md:pt-[22rem] pb-[12rem] min-h-screen w-full flex flex-col justify-center items-center overflow-hidden font-sans"
    >
      
      {/* SEAMLESS TOP WAVE CURVE */}
      <div className="absolute top-0 left-0 w-full rotate-180 pointer-events-none transform -translate-y-[1px] z-10">
        <svg 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none" 
          className="w-full h-[60px] md:h-[90px] fill-white"
        >
          <path d="M0,40 C320,120 720,0 1120,100 C1280,140 1360,80 1440,60 L1440,120 L0,120 Z"></path>
        </svg>
      </div>

      {/* Center Aligned Header Title Frame - Balanced Spacing */}
      <div className="max-w-[94rem] w-full mx-auto px-6 md:px-12 flex flex-col items-center justify-center relative z-20 mt-10 mb-16 text-center class-header-container">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-950 tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.04)] select-none relative">
          Certifications
        </h2>
      </div>

      {/* Main Grid Content Area Layout Frame */}
      <div className="max-w-[94rem] w-full mx-auto px-6 md:px-12 flex flex-col gap-y-12 relative z-20 items-center justify-center">
        
        {/* ROW 1: Explicit 4 Column Grid Alignment Map */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 w-full items-stretch justify-center">
          {firstRowItems.map((cert, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[32px] p-6 md:p-8 border border-amber-950/10 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left items-start w-full h-full"
            >
              <div className="space-y-5 w-full">
                {/* Clean Hex Circle Container */}
                <div className="text-3xl bg-amber-50 w-14 h-14 flex items-center justify-center rounded-2xl border border-amber-100/70 shrink-0 shadow-inner">
                  {cert.icon}
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-black text-slate-950 tracking-tight leading-snug line-clamp-3 min-h-[4rem]">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] font-black text-slate-400 tracking-wider uppercase pt-1">
                    Issued: {cert.date}
                  </p>
                </div>
              </div>

              {/* Massive View Action Button Anchor Segment */}
              <div className="w-full pt-6 mt-6 border-t border-slate-100 flex justify-center">
                <a 
                  href={cert.pdfFile}
                  target="_blank" 
                  rel="noreferrer" 
                  className="portfolio-btn portfolio-btn-dark text-base px-8 py-5 tracking-wider w-full"
                >
                  📄 VIEW PDF CERTIFICATE
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ROW 2: Explicit 3 Column Grid Alignment Map */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 w-full items-stretch justify-center">
          {secondRowItems.map((cert, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[32px] p-6 md:p-8 border border-amber-950/10 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left items-start w-full h-full"
            >
              <div className="space-y-5 w-full">
                {/* Clean Hex Circle Container */}
                <div className="text-3xl bg-amber-50 w-14 h-14 flex items-center justify-center rounded-2xl border border-amber-100/70 shrink-0 shadow-inner">
                  {cert.icon}
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-black text-slate-950 tracking-tight leading-snug line-clamp-3 min-h-[4rem]">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] font-black text-slate-400 tracking-wider uppercase pt-1">
                    Issued: {cert.date}
                  </p>
                </div>
              </div>

              {/* Massive View Action Button Anchor Segment */}
              <div className="w-full pt-6 mt-6 border-t border-slate-100 flex justify-center">
                <a 
                  href={cert.pdfFile}
                  target="_blank" 
                  rel="noreferrer" 
                  className="portfolio-btn portfolio-btn-dark text-base px-8 py-5 tracking-wider w-full"
                >
                  📄 VIEW PDF CERTIFICATE
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* SEAMLESS BOTTOM WAVE CURVE */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none transform translate-y-[1px] z-10">
        <svg 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none" 
          className="w-full h-[60px] md:h-[90px] fill-white"
        >
          <path d="M0,40 C320,120 720,0 1120,100 C1280,140 1360,80 1440,60 L1440,120 L0,120 Z"></path>
        </svg>
      </div>

    </section>
  );
}

export default Certificates;