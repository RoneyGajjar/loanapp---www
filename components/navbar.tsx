import React from 'react'

const Navbar = () => {
  return (
    <>
      <header className="bg-primary border-b border-primary-container sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-9xl mx-auto h-24">
          <a href="./">
            <div className="text-2xl font-black text-white tracking-tighter font-headline flex items-center gap-2 px-0 py-0">
              {/* Adjust the h-8 (height) to scale your logo proportionally */}
              <img
                src="/stratmire_logo.png"
                alt="Stratmire Logo"
                className="w-56 object-contain"
              />
            </div>
          </a>
          <nav className="hidden md:flex gap-4 items-center">
            <div className="hidden lg:flex items-center gap-8">
              <a className="text-slate-300/80 hover:text-white transition-colors font-headline font-bold tracking-tight text-sm uppercase" href="./">Home</a>
              <a className="text-slate-300/80 hover:text-white transition-colors font-headline font-bold tracking-tight text-sm uppercase" href="/about">About Us</a>
              <a className="text-slate-300/80 hover:text-white transition-colors font-headline font-bold tracking-tight text-sm uppercase" href="./loanprogram">Loan Programs</a>
              <a className="text-slate-300/80 hover:text-white transition-colors font-headline font-bold tracking-tight text-sm uppercase" href="/partners">Become a Partner</a>
              <a className="text-slate-300/80 hover:text-white transition-colors font-headline font-bold tracking-tight text-sm uppercase" href="./mortgagecalc">Mortgage Calculator</a>
              <a className="text-slate-300/80 hover:text-white transition-colors font-headline font-bold tracking-tight text-sm uppercase" href="/business-services">Business Services</a>
              <a href="./contact" className="text-slate-300/80 hover:text-white transition-colors font-headline font-bold tracking-tight text-sm uppercase">Contact Us</a>
            </div>
          </nav>
          <a href="./login" className="bg-white text-primary px-7 py-3 font-headline font-bold text-[13px] uppercase tracking-widest rounded-md hover:bg-opacity-90 transition-all">
            Account Login
          </a>
        </div>
      </header>
    </>
  )
}

export default Navbar;