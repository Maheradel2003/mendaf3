import React from 'react';
import { ScreenName, OutingSummary } from '../types';
import { RECENT_OUTINGS, USERS } from '../constants';

interface Props {
    navigateTo: (screen: ScreenName, params?: { outingId?: string }) => void;
}

export default function HomeScreen({ navigateTo }: Props) {
    const me = USERS['1'];

    return (
        <>
            {/* Header Section */}
            <header className="sticky top-0 left-0 right-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5 pt-safe-top transition-colors duration-300">
                <div className="px-5 py-4 flex justify-between items-center w-full">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center shadow-[0_0_15px_rgba(19,236,128,0.3)]">
                            <span className="material-icons-round text-background-dark text-lg font-bold">receipt_long</span>
                        </div>
                        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                            Men Daf3
                        </h1>
                    </div>
                    <button className="relative group p-1 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                        <img alt="User Profile" className="w-9 h-9 rounded-full object-cover border-2 border-transparent group-hover:border-primary transition-all" src={me.avatarUrl} />
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-background-light dark:border-background-dark rounded-full"></span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 px-4 py-4 flex flex-col gap-6 pb-32">
                {/* Summary Dashboard */}
                <section className="mt-2">
                    <div className="bg-surface-dark border border-white/5 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
                        {/* Abstract bg pattern */}
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
                        <div className="relative z-10">
                            <p className="text-gray-400 text-sm font-medium mb-1">Total Owed to You</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-extrabold text-white">4,250</span>
                                <span className="text-lg font-bold text-primary">EGP</span>
                            </div>
                            
                            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                                <div className="flex flex-col">
                                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Your Debt</span>
                                    <span className="text-white font-bold text-lg">1,200 <span className="text-xs text-gray-400 font-normal">EGP</span></span>
                                </div>
                                <button className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-semibold text-primary transition-colors border border-white/5">
                                    View Analysis
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* List Header */}
                <div className="flex justify-between items-end px-1">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Outings</h2>
                    <button className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors">See All</button>
                </div>

                {/* Outings Feed */}
                <section className="flex flex-col gap-4">
                    {RECENT_OUTINGS.map((outing) => (
                        <OutingCard key={outing.id} outing={outing} onClick={() => navigateTo('outing_detail', { outingId: outing.id })} />
                    ))}
                </section>
            </main>

            {/* Floating Action Button (FAB) */}
            <div className="fixed bottom-6 right-6 z-40 pb-safe-bottom pr-safe-right lg:absolute">
                <button 
                    onClick={() => navigateTo('add_expense')}
                    className="group flex items-center gap-2 bg-primary hover:bg-primary-dark text-surface-darker rounded-2xl pl-4 pr-5 py-4 shadow-[0_8px_30px_rgb(19,236,128,0.4)] transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                    <span className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors">
                        <span className="material-icons-round text-xl">add</span>
                    </span>
                    <span className="font-extrabold text-sm tracking-wide">New Outing</span>
                </button>
            </div>
        </>
    );
}

function OutingCard({ outing, onClick }: { outing: OutingSummary, onClick: () => void, key?: React.Key }) {
    const isActive = outing.status === 'ACTIVE';
    const hasDebt = outing.userDebt > 0;
    const isOwed = outing.userDebt < 0;

    return (
        <article 
            onClick={onClick}
            className={`group relative bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-white/5 cursor-pointer active:scale-[0.98] ${!isActive ? 'opacity-70 hover:opacity-100' : ''}`}
        >
            <div className="absolute top-4 right-4">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${isActive ? 'bg-primary/20 text-primary border-primary/20' : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/10'}`}>
                    {outing.status}
                </span>
            </div>

            <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${outing.iconBgClass} ${!isActive ? 'grayscale group-hover:grayscale-0' : ''}`}>
                    {outing.icon}
                </div>
                
                <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white truncate pr-16 group-hover:text-primary transition-colors">{outing.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">{outing.date}</p>
                    
                    <div className="mt-4 flex justify-between items-end">
                        {/* Avatars */}
                        <div className="flex -space-x-2 overflow-hidden py-1 pl-1">
                            {outing.participants.slice(0, 3).map((user, idx) => (
                                <img key={user.id} alt={user.name} src={user.avatarUrl} className={`inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-surface-dark object-cover ${!isActive ? 'grayscale' : ''}`} style={{ zIndex: 3 - idx }} />
                            ))}
                            {outing.participants.length > 3 && (
                                <div className="flex items-center justify-center h-7 w-7 rounded-full ring-2 ring-white dark:ring-surface-dark bg-gray-100 dark:bg-white/10 text-[10px] font-bold text-gray-600 dark:text-gray-300 z-0">
                                    +{outing.participants.length - 3}
                                </div>
                            )}
                        </div>
                        
                        {/* Total */}
                        <div className="text-right">
                            <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-semibold">Total Cost</p>
                            <p className={`text-sm font-bold ${isActive ? 'text-slate-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 decoration-slate-400'}`}>
                                {outing.totalCost.toLocaleString()} <span className="text-xs font-normal text-gray-500">EGP</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* User Specific Debt Info (Conditional) */}
            {isActive && outing.userDebt !== 0 && (
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-white/5 flex items-center gap-2">
                    {hasDebt ? (
                        <>
                            <span className="material-icons-round text-red-400 text-sm">arrow_outward</span>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-300">You owe <span className="text-red-400 font-bold">{outing.userDebt} EGP</span></p>
                        </>
                    ) : (
                        <>
                            <span className="material-icons-round text-primary text-sm">arrow_downward</span>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-300">You are owed <span className="text-primary font-bold">{Math.abs(outing.userDebt)} EGP</span></p>
                        </>
                    )}
                </div>
            )}
        </article>
    );
}