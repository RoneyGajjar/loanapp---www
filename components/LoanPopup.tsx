"use client"
import React from 'react';
import { useRouter } from 'next/navigation';
import { X, Home, Timer, Building2 } from 'lucide-react';

interface LoanSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoanPopup({ isOpen, onClose }: LoanSelectionModalProps) {
  const router = useRouter();

  // If the modal isn't open, don't render anything
  if (!isOpen) return null;

  // Handler to route the user and close the modal
  const handleSelection = (loanType: string) => {
    // You can customize the routing logic based on the loanType later
    // e.g., router.push(`/userjourney?type=${loanType}`)
    router.push('/userjourney');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      {/* Modal Container */}
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl relative overflow-hidden animate-in fade-in zoom-in duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header Area */}
        <div className="p-8 pb-6 flex justify-between items-start">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            What kind of loan are you looking for?
          </h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-800 transition-colors p-1"
            aria-label="Close modal"
          >
            <X size={32} strokeWidth={1.5} />
          </button>
        </div>

        {/* Buttons Area */}
        <div className="px-8 pb-8 space-y-4">
          
          <button 
            onClick={() => handleSelection('full-residential')}
            className="w-full flex items-center gap-6 bg-[#0a1161] hover:bg-[#151c75] text-white p-6 md:p-8 rounded-lg transition-all shadow-md group"
          >
            <Home size={36} strokeWidth={1.5} className="shrink-0 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-xl md:text-2xl font-bold text-left leading-tight">
              Full Residential Home Loan<br/>(Purchase/Refinance)
            </span>
          </button>

          <button 
            onClick={() => handleSelection('quick-residential')}
            className="w-full flex items-center gap-6 bg-[#0a1161] hover:bg-[#151c75] text-white p-6 md:p-8 rounded-lg transition-all shadow-md group"
          >
            <Timer size={36} strokeWidth={1.5} className="shrink-0 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-xl md:text-2xl font-bold text-left leading-tight">
              Quick Residential Home Loan<br/>(Purchase/Refinance)
            </span>
          </button>

          <button 
            onClick={() => handleSelection('commercial')}
            className="w-full flex items-center gap-6 bg-[#0a1161] hover:bg-[#151c75] text-white p-6 md:p-8 rounded-lg transition-all shadow-md group"
          >
            <Building2 size={36} strokeWidth={1.5} className="shrink-0 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-xl md:text-2xl font-bold text-left leading-tight">
              Commercial Real Estate Loan
            </span>
          </button>

        </div>
      </div>
    </div>
  );
}