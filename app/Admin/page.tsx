import React from 'react';

export default function AdminVault(): React.JSX.Element {
  return (
    <div className="bg-background text-on-background font-body antialiased min-h-screen">
      {/* SideNavBar */}
      <aside className="flex flex-col h-full fixed left-0 top-0 overflow-y-auto bg-slate-50 dark:bg-[#001510] w-64 border-r-0 z-40">
        <div className="p-8">
          <h1 className="text-lg font-black text-[#190f00] dark:text-white font-headline tracking-tighter">
            Admin Vault
          </h1>
          <p className="text-xs text-on-surface-variant/70 font-label uppercase tracking-widest mt-1">
            Institutional Access
          </p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {/* Active State: Dashboard */}
          <a
            className="flex items-center space-x-3 bg-[#006b5c]/10 text-[#006b5c] font-semibold rounded-lg px-4 py-3 transition-all"
            href="#"
          >
            <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
            <span className="font-label">Dashboard</span>
          </a>
          <a
            className="flex items-center space-x-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 px-4 py-3 hover:translate-x-1 transition-transform rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined" data-icon="payments">payments</span>
            <span className="font-label">Loans</span>
          </a>
          <a
            className="flex items-center space-x-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 px-4 py-3 hover:translate-x-1 transition-transform rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined" data-icon="assignment">assignment</span>
            <span className="font-label">Applications</span>
          </a>
          <a
            className="flex items-center space-x-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 px-4 py-3 hover:translate-x-1 transition-transform rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined" data-icon="account_balance">account_balance</span>
            <span className="font-label">Lenders</span>
          </a>
          <a
            className="flex items-center space-x-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 px-4 py-3 hover:translate-x-1 transition-transform rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
            <span className="font-label">Analytics</span>
          </a>
          <a
            className="flex items-center space-x-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 px-4 py-3 hover:translate-x-1 transition-transform rounded-lg"
            href="#"
          >
            <span className="material-symbols-outlined" data-icon="settings">settings</span>
            <span className="font-label">Settings</span>
          </a>
        </nav>

        <div className="p-6 border-t border-outline-variant/10">
          <button className="w-full bg-primary text-on-primary py-3 px-4 rounded-xl font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
            New Application
          </button>
          <div className="mt-6 flex items-center gap-3">
            <img
              className="w-10 h-10 rounded-full object-cover grayscale"
              alt="Portrait of a professional male administrator in a clean modern office setting"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdFna6YN1UeGExbn5tAvyWIHZyLJtAjih5oT9QBszGFt1RC4fgWBGXEKLhGNlExnHryVtyPZLpxnI6TL1iYu-invztwxk8zQVQu080OEAymq6AIRSpR5UbpzhBoJQIwmBE6NPtqK7JPzxGo2cZHNCFoIJOuItRDMYe8Xv9cU9yQssERXTRY6iq-jNYfq9HNI6Qr8GhRE9VFpLKEPnqEWZ6HSG-14a4xk1PHmy9HQ4hrl1iYr1uRiQrkTa5E6D8TUMd36Jd3Zyl9FQ"
            />
            <div>
              <p className="text-sm font-bold text-on-background">Admin User Profile</p>
              <p className="text-[10px] text-on-surface-variant font-label">System Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8 bg-surface-container-low min-h-screen flex flex-col">
        {/* Header Section */}
        <header className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-headline font-extrabold tracking-tight text-primary">
              Vault Analytics
            </h2>
            <p className="text-on-surface-variant font-body">
              Overview of institutional activity and lender performance.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-surface-container-lowest px-4 py-2 rounded-lg flex items-center gap-2 text-sm text-on-surface-variant font-medium">
              <span className="material-symbols-outlined text-lg" data-icon="calendar_today">
                calendar_today
              </span>
              Oct 24 - Oct 31, 2024
            </div>
            <button className="bg-secondary text-on-secondary px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-all">
              Export Report
            </button>
          </div>
        </header>

        {/* Summary Cards (Bento Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="col-span-1 bg-white/60 backdrop-blur-[12px] p-6 rounded-xl shadow-[0_20px_40px_rgba(25,28,29,0.06)] border border-white/40">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-primary-fixed rounded-lg text-on-primary-fixed">
                <span className="material-symbols-outlined" data-icon="group">group</span>
              </div>
              <span className="text-secondary text-xs font-bold bg-secondary-container/30 px-2 py-1 rounded-full">
                +12%
              </span>
            </div>
            <p className="text-on-surface-variant text-sm font-label mb-1">Total Users</p>
            <h3 className="text-2xl font-headline font-bold text-primary">12,842</h3>
          </div>

          <div className="col-span-1 bg-white/60 backdrop-blur-[12px] p-6 rounded-xl shadow-[0_20px_40_rgba(25,28,29,0.06)] border border-white/40">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-secondary-container rounded-lg text-on-secondary-container">
                <span className="material-symbols-outlined" data-icon="account_balance">account_balance</span>
              </div>
              <span className="text-on-surface-variant text-xs font-medium">Stable</span>
            </div>
            <p className="text-on-surface-variant text-sm font-label mb-1">Total Lenders</p>
            <h3 className="text-2xl font-headline font-bold text-primary">456</h3>
          </div>

          <div className="col-span-1 bg-white/60 backdrop-blur-[12px] p-6 rounded-xl shadow-[0_20px_40px_rgba(25,28,29,0.06)] border border-white/40">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-tertiary-container rounded-lg text-tertiary-fixed-dim">
                <span className="material-symbols-outlined" data-icon="pending_actions">pending_actions</span>
              </div>
              <span className="text-error text-xs font-bold bg-error-container/30 px-2 py-1 rounded-full">
                Urgent
              </span>
            </div>
            <p className="text-on-surface-variant text-sm font-label mb-1">Pending Applications</p>
            <h3 className="text-2xl font-headline font-bold text-primary">84</h3>
          </div>

          <div className="col-span-1 relative overflow-hidden bg-primary-container p-6 rounded-xl shadow-xl">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <p className="text-primary-fixed text-sm font-label mb-1 opacity-80">Total Value Locked</p>
                <h3 className="text-2xl font-headline font-bold text-white">$4.2B</h3>
              </div>
              <div className="mt-4 flex gap-1 items-end">
                <div className="w-2 h-4 bg-primary-fixed/20 rounded-sm"></div>
                <div className="w-2 h-6 bg-primary-fixed/40 rounded-sm"></div>
                <div className="w-2 h-10 bg-primary-fixed/60 rounded-sm"></div>
                <div className="w-2 h-8 bg-primary-fixed/80 rounded-sm"></div>
                <div className="w-2 h-12 bg-primary-fixed rounded-sm"></div>
              </div>
            </div>
            {/* Abstract visual element */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-secondary rounded-full blur-3xl opacity-20"></div>
          </div>
        </div>

        {/* Detailed Data Table Section */}
        <div className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/10 shadow-sm flex-1">
          <div className="flex justify-between items-center mb-8">
            <div className="flex gap-4">
              <button className="font-headline font-bold text-primary border-b-2 border-secondary pb-2">
                Active Users
              </button>
              <button className="font-headline font-medium text-on-surface-variant hover:text-primary pb-2 transition-colors">
                Institutional Lenders
              </button>
            </div>
            <div className="relative">
              <span
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg"
                data-icon="search"
              >
                search
              </span>
              <input
                className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-lg text-sm w-64 focus:ring-1 focus:ring-secondary outline-none"
                placeholder="Search entries..."
                type="text"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-4">
              <thead>
                <tr className="text-on-surface-variant text-xs font-label uppercase tracking-widest">
                  <th className="pb-2 px-4">Entity</th>
                  <th className="pb-2 px-4">Status</th>
                  <th className="pb-2 px-4">Risk Profile</th>
                  <th className="pb-2 px-4 text-right">Activity</th>
                  <th className="pb-2 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {/* Table Row 1 */}
                <tr className="group hover:bg-surface-container-low transition-colors">
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 rounded-l-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-fixed flex items-center justify-center rounded-lg font-bold text-on-primary-fixed">
                        JS
                      </div>
                      <div>
                        <p className="font-bold text-primary">Julian Sterling</p>
                        <p className="text-xs text-on-surface-variant">julian.s@privatevault.com</p>
                      </div>
                    </div>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4">
                    <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-full text-[10px] font-bold uppercase tracking-tight">
                      Active
                    </span>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-outline-variant/30 rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-secondary"></div>
                      </div>
                      <span className="text-xs font-medium">Low</span>
                    </div>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 text-right">
                    <p className="text-primary font-medium">2 min ago</p>
                    <p className="text-xs text-on-surface-variant">Dashboard viewed</p>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 text-right rounded-r-xl">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant" title="View">
                        <span className="material-symbols-outlined text-lg" data-icon="visibility">visibility</span>
                      </button>
                      <button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant" title="Edit">
                        <span className="material-symbols-outlined text-lg" data-icon="edit">edit</span>
                      </button>
                      <button className="px-3 py-1 hover:bg-primary hover:text-white rounded-lg transition-colors text-xs font-bold border border-outline-variant/20 cursor-pointer">
                        Manage
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Table Row 2 */}
                <tr className="group hover:bg-surface-container-low transition-colors">
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 rounded-l-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary-container flex items-center justify-center rounded-lg font-bold text-on-secondary-container">
                        AL
                      </div>
                      <div>
                        <p className="font-bold text-primary">Apex Lending Group</p>
                        <p className="text-xs text-on-surface-variant">institutional@apexlend.io</p>
                      </div>
                    </div>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4">
                    <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full text-[10px] font-bold uppercase tracking-tight">
                      Review
                    </span>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-outline-variant/30 rounded-full overflow-hidden">
                        <div className="w-1/4 h-full bg-error"></div>
                      </div>
                      <span className="text-xs font-medium">High</span>
                    </div>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 text-right">
                    <p className="text-primary font-medium">1 hour ago</p>
                    <p className="text-xs text-on-surface-variant">API Withdrawal</p>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 text-right rounded-r-xl">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant" title="View">
                        <span className="material-symbols-outlined text-lg" data-icon="visibility">visibility</span>
                      </button>
                      <button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant" title="Edit">
                        <span className="material-symbols-outlined text-lg" data-icon="edit">edit</span>
                      </button>
                      <button className="px-3 py-1 hover:bg-primary hover:text-white rounded-lg transition-colors text-xs font-bold border border-outline-variant/20 cursor-pointer">
                        Manage
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Table Row 3 */}
                <tr className="group hover:bg-surface-container-low transition-colors">
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 rounded-l-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-tertiary-fixed flex items-center justify-center rounded-lg font-bold text-on-tertiary-fixed">
                        EF
                      </div>
                      <div>
                        <p className="font-bold text-primary">Elena Fischer</p>
                        <p className="text-xs text-on-surface-variant">e.fischer@privatetrust.com</p>
                      </div>
                    </div>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4">
                    <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-full text-[10px] font-bold uppercase tracking-tight">
                      Active
                    </span>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-outline-variant/30 rounded-full overflow-hidden">
                        <div className="w-1/2 h-full bg-on-tertiary-container"></div>
                      </div>
                      <span className="text-xs font-medium">Medium</span>
                    </div>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 text-right">
                    <p className="text-primary font-medium">12 hours ago</p>
                    <p className="text-xs text-on-surface-variant">Profile Updated</p>
                  </td>
                  <td className="bg-surface-container-low/50 group-hover:bg-transparent px-4 py-4 text-right rounded-r-xl">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant" title="View">
                        <span className="material-symbols-outlined text-lg" data-icon="visibility">visibility</span>
                      </button>
                      <button className="p-2 hover:bg-white rounded-lg transition-colors text-on-surface-variant" title="Edit">
                        <span className="material-symbols-outlined text-lg" data-icon="edit">edit</span>
                      </button>
                      <button className="px-3 py-1 hover:bg-primary hover:text-white rounded-lg transition-colors text-xs font-bold border border-outline-variant/20 cursor-pointer">
                        Manage
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-between items-center text-xs text-on-surface-variant font-medium">
            <p>Showing 3 of 12,842 entities</p>
            <div className="flex gap-2">
              <button className="p-2 bg-surface-container-low rounded-lg hover:bg-outline-variant/20 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span>
              </button>
              <button className="p-2 bg-primary text-on-primary rounded-lg cursor-pointer">1</button>
              <button className="p-2 bg-surface-container-low rounded-lg hover:bg-outline-variant/20 transition-colors cursor-pointer">2</button>
              <button className="p-2 bg-surface-container-low rounded-lg hover:bg-outline-variant/20 transition-colors cursor-pointer">3</button>
              <button className="p-2 bg-surface-container-low rounded-lg hover:bg-outline-variant/20 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center text-on-surface-variant text-[10px] font-label uppercase tracking-widest">
          <p>© 2024 The Private Vault. Member FDIC. Equal Housing Lender.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-primary transition-colors" href="#">Lender Disclosure</a>
            <a className="hover:text-primary transition-colors" href="#">Contact Support</a>
          </div>
        </footer>
      </main>

      {/* Floating Action Button (FAB) */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-14 h-14 bg-secondary text-on-secondary rounded-full flex items-center justify-center shadow-[0_20px_40px_rgba(0,107,92,0.3)] hover:scale-105 active:scale-95 transition-all cursor-pointer">
          <span className="material-symbols-outlined text-3xl" data-icon="add">add</span>
        </button>
      </div>
    </div>
  );
}