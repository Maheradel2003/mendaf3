import React from 'react';
import { ScreenName } from '../types';
import { MOCK_BALANCES, MOCK_SETTLEMENTS, USERS, RECENT_OUTINGS } from '../constants';

interface Props {
    navigateTo: (screen: ScreenName) => void;
}

export default function SettlementScreen({ navigateTo }: Props) {
    const outing = RECENT_OUTINGS[0]; // Assuming Sahel trip context

    return (
        <div className="flex flex-col min-h-screen bg-[radial-gradient(rgba(19,236,128,0.03)_1px,transparent_1px)]" style={{ backgroundSize: '20px 20px' }}>
            {/* Sticky Header (Glassmorphism) */}
            <header className="fixed top-0 w-full max-w-md z-50 px-4 py-4 flex items-center justify-between bg-background-dark/85 backdrop-blur-md border-b border-primary/10">
                <button onClick={() => navigateTo('outing_detail')} className="p-2 -ml-2 rounded-full hover:bg-surface-dark transition-colors group">
                    <span className="material-icons-round text-slate-400 group-hover:text-primary transition-colors">arrow_back_ios_new</span>
                </button>
                <div className="text-center">
                    <h1 className="text-lg font-bold text-white tracking-tight">{outing.title}</h1>
                    <p className="text-xs text-primary font-medium tracking-wide uppercase opacity-80">Settlement Report</p>
                </div>
                <button className="p-2 -mr-2 rounded-full hover:bg-surface-dark transition-colors group">
                    <span className="material-icons-round text-slate-400 group-hover:text-primary transition-colors">more_horiz</span>
                </button>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 pt-24 pb-32 px-4 space-y-8 overflow-y-auto no-scrollbar">
                
                {/* Summary Card Section */}
                <section className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Balance Summary</h2>
                        <span className="text-xs font-medium bg-[#162f23] text-slate-300 px-2 py-1 rounded-full border border-slate-700/50">
                            Total Spent: {outing.totalCost.toLocaleString()} EGP
                        </span>
                    </div>
                    
                    <div className="bg-[#162f23] rounded-2xl border border-slate-800 shadow-lg overflow-hidden">
                        {/* Table Header */}
                        <div className="grid grid-cols-4 gap-2 px-4 py-3 bg-[#0d1b14]/50 border-b border-slate-800 text-xs font-medium text-slate-400">
                            <div className="col-span-1">Member</div>
                            <div className="text-right">Paid</div>
                            <div className="text-right">Share</div>
                            <div className="text-right font-bold text-primary">Bal.</div>
                        </div>
                        
                        {/* Table Rows */}
                        <div className="divide-y divide-slate-800/50 text-sm">
                            {MOCK_BALANCES.map((bal, idx) => {
                                const user = USERS[bal.userId];
                                const isPositive = bal.balance > 0;
                                const isNegative = bal.balance < 0;
                                
                                return (
                                    <div key={idx} className="grid grid-cols-4 gap-2 px-4 py-3.5 items-center hover:bg-slate-800/20 transition-colors">
                                        <div className="col-span-1 flex items-center gap-2">
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${isPositive ? 'bg-gradient-to-br from-primary to-emerald-600 text-black' : 'bg-slate-700 text-white'}`}>
                                                {user.initial}
                                            </div>
                                            <span className={`truncate font-medium ${isPositive ? 'text-white' : 'text-slate-300'}`}>
                                                {user.name.split(' ')[0]}
                                            </span>
                                        </div>
                                        <div className="text-right text-slate-400 font-mono">{bal.paid}</div>
                                        <div className="text-right text-slate-400 font-mono">{bal.share}</div>
                                        <div className={`text-right font-bold font-mono text-xs md:text-sm py-1 px-1.5 rounded ml-auto w-fit ${isPositive ? 'text-primary bg-primary/10' : isNegative ? 'text-error-soft bg-error-bg' : 'text-slate-400 bg-slate-800'}`}>
                                            {isPositive ? '+' : ''}{bal.balance}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Settlement Plan Section */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2 px-1">
                        <span className="material-icons-round text-primary text-sm">swap_horiz</span>
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Settlement Plan</h2>
                    </div>

                    <div className="space-y-3">
                        {MOCK_SETTLEMENTS.map((settlement) => {
                            const fromUser = USERS[settlement.fromUserId];
                            const toUser = USERS[settlement.toUserId];

                            return (
                                <div key={settlement.id} className="relative group">
                                    <div className="absolute inset-0 bg-primary/5 rounded-xl blur-sm group-hover:bg-primary/10 transition-all duration-300"></div>
                                    <div className="relative bg-[#162f23] border border-slate-700/50 p-4 rounded-xl flex items-center justify-between shadow-md">
                                        
                                        {/* Left: Transfer Flow */}
                                        <div className="flex items-center gap-3 flex-1">
                                            <div className="flex flex-col items-center gap-0.5 min-w-[3rem]">
                                                <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center relative z-10">
                                                    <span className="text-sm font-bold text-white">{fromUser.initial}</span>
                                                </div>
                                                <span className="text-[10px] font-medium text-slate-400">{fromUser.name.split(' ')[0]}</span>
                                            </div>
                                            
                                            <div className="flex-1 flex flex-col items-center justify-center px-1">
                                                <span className="text-[10px] uppercase text-slate-500 font-semibold mb-1 tracking-widest">pays</span>
                                                <div className="w-full h-0.5 bg-slate-700 relative">
                                                    <div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-slate-700 rotate-45 transform"></div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col items-center gap-0.5 min-w-[3rem]">
                                                <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center relative z-10 shadow-[0_0_10px_rgba(19,236,128,0.2)]">
                                                    <span className="text-sm font-bold text-primary">{toUser.initial}</span>
                                                </div>
                                                <span className="text-[10px] font-medium text-primary">{toUser.name.split(' ')[0]}</span>
                                            </div>
                                        </div>

                                        {/* Right: Amount */}
                                        <div className="pl-4 ml-2 border-l border-slate-700/50 flex flex-col items-end">
                                            <span className="text-xl font-bold text-white tracking-tight font-mono">{settlement.amount}</span>
                                            <span className="text-[10px] font-bold text-slate-500 uppercase">EGP</span>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </section>
                
                <div className="h-4"></div>
            </main>

            {/* Footer Action */}
            <div className="fixed bottom-0 w-full max-w-md p-4 pb-8 z-50 bg-background-dark/90 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.4)] lg:absolute">
                <button className="w-full bg-primary hover:bg-primary-dark text-slate-900 font-extrabold text-lg py-3.5 rounded-xl shadow-[0_0_20px_rgba(19,236,128,0.3)] transition-all transform active:scale-[0.98] flex items-center justify-center gap-3">
                    <span className="w-6 h-6 flex items-center justify-center">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path>
                        </svg>
                    </span>
                    Share to WhatsApp
                </button>
            </div>
        </div>
    );
}
