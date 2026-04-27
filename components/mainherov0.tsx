import React from 'react'
import Link from 'next/link' // Import the optimized Next.js router link

const Mainherov0 = () => {
  return (
    <>
    <section className="relative h-[850px] flex items-center overflow-hidden vault-gradient">
          <div className="absolute inset-0 opacity-40">
            <img className="w-full h-full object-cover grayscale mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPc02GeYMHj7n4N47HG5IgbeEpZ19qzslk6Vh5Z7xLXDYu0SOXUcfM9BO5KQzBJpVb5Zvc3t9cjfbWB1bSwLCKjKPGe_UiOW5mp5cmjjioh9kjF0vywgPnL9x33NoWrZ97kEr-lDvGhipNkB01HmziObHHciUkJ1XlYKacoOvOyhFf4QRr-beyynRlwP09Hn_bpDRIlgreF6IsfwpfFs27q4W6ebee7I38tXOBkXMgzhcRDa-JECBfZAWGSOfir66_ovcvCTKp_O0" alt="Hero background" />
          </div>
          <div className="relative z-10 container mx-auto px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-10">
              <h1 className="text-white font-headline font-extrabold text-5xl md:text-7xl leading-tight tracking-tight mb-8">
                ALL-IN-ONE, SOLUTION-DRIVEN FUNDING YOU CAN RELY ON
              </h1>
              <p className="text-primary-fixed text-lg md:text-xl max-w-3xl leading-relaxed mb-12 opacity-90">
                Whether you’re seeking capital to grow your business, acquire or refinance, or invest in
                residential or commercial real estate, the Stratmire Capital team delivers tailored funding
                solutions designed to help you achieve your financial ambitions with precision and confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                
                {/* Upgraded to <Link>. 
                  If logged in -> routes to /userjourney instantly.
                  If logged out -> Middleware catches it and forces them to /login.
                */}
                <Link 
                  href="/userjourney" 
                  className="bg-secondary text-on-secondary px-10 py-5 rounded-md font-headline font-bold uppercase tracking-wider text-sm shadow-xl shadow-black/20 hover:brightness-110 transition-all text-center"
                >
                  Apply for a loan
                </Link>

                <button 
                  data-cal-link="roney-gajjar-qbehlx/15min" 
                  data-cal-namespace="15min"
                  data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-md font-bold text-lg hover:bg-white/20 transition-all">
                  Schedule a meeting with an expert
                </button>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}

export default Mainherov0