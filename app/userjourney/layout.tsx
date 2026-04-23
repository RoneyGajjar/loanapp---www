import React from 'react';
import { 
  User, 
  Wallet, 
  Home, 
  HelpCircle, 
  Settings, 
  Bell, 
  ArrowLeft 
} from "lucide-react";
import Navbar from '@/components/navbar';

export default function UserJourneyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col antialiased">
      {/* Top Navigation */}
      <Navbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-72 bg-surface-container-low border-r border-outline-variant/10 p-6 fixed h-[calc(100vh-72px)]">
          <div className="mb-10">
            <h2 className="font-headline text-lg font-black text-primary">Application Journey</h2>
            {/* <div className="mt-4">
              <div className="flex justify-between items-center mb-2 text-[10px] uppercase font-bold tracking-widest">
                <span className="text-on-surface-variant">Progress</span>
                <span className="text-secondary">65% Complete</span>
              </div>
              <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[65%]" />
              </div>
            </div> */}
          </div>

          <nav className="flex-1 space-y-2">
            <SidebarItem icon={<User size={20}/>} label="Borrower Info" active />
            <SidebarItem icon={<Wallet size={20}/>} label="Loan Details" />
            <SidebarItem icon={<Home size={20}/>} label="Property Info" />
          </nav>

          <div className="pt-6 border-t border-outline-variant/10 space-y-4">
            <div className="flex items-center gap-3 text-on-surface-variant hover:text-primary cursor-pointer text-sm font-medium">
              <HelpCircle size={18} /> Support
            </div>
            <div className="flex items-center gap-3 text-on-surface-variant hover:text-primary cursor-pointer text-sm font-medium">
              <Settings size={18} /> Settings
            </div>
          </div>
        </aside>

        {/* Page Content */}
        <main className="flex-1 md:ml-72 p-8 lg:p-12 bg-surface">
          {children}
        </main>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer ${
      active 
        ? 'bg-white shadow-sm text-primary font-bold' 
        : 'text-on-surface-variant hover:bg-surface-variant/50'
    }`}>
      <span className={active ? 'text-secondary' : ''}>{icon}</span>
      <span className="text-sm font-headline">{label}</span>
    </div>
  );
}