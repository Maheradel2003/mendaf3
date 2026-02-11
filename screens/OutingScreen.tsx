import React, { useState } from 'react';
import { ScreenName } from '../types';
import { MOCK_EXPENSES, RECENT_OUTINGS, USERS } from '../constants';

interface Props {
    navigateTo: (screen: ScreenName, params?: { outingId?: string }) => void;
    outingId: string | null;
}

export default function OutingScreen({ navigateTo, outingId }: Props) {
    const [activeTab, setActiveTab] = useState<'participants' | 'expenses'>('expenses');
    
    const outing = RECENT_OUTINGS.find(o => o.id === outingId) || RECENT_OUTINGS[0];
    const expenses = MOCK_EXPENSES; // Using mock for all
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    return (
        <div className="flex flex-col min-h-screen">
            {/* Sticky Header */}
            <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                <div className="px-4 py-4 flex items-center justify-between w-full">
                    <button onClick={() => navigateTo('home')} className="p-2 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300">
                        <span className="material-icons-round">arrow_back</span>
                    </button>
                    <div className="text-center">
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{outing.title}</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{outing.date}</p>
                    </div>
                    <button className="p-2 -mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300">
                        <span className="material-icons-round">more_vert</span>
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow flex flex-col w-full px-4 pt-4 pb-32">
                {/* Tabs */}
                <div className="bg-gray-200 dark:bg-gray-800 p-1 rounded-xl flex mb-6 relative">
                    {/* Active Tab Indicator */}
                    <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white dark:bg-gray-700 rounded-lg shadow-sm transition-all duration-300 ease-out ${activeTab === 'expenses' ? 'left-1/2 ml-[2px]' : 'left-1'}`}></div>
                    
                    <button 
                        onClick={() => setActiveTab('participants')}
                        className={`relative z-10 w-1/2 py-2 text-sm transition-colors ${activeTab === 'participants' ? 'font-bold text-gray-900 dark:text-white' : 'font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                    >
                        Participants
                    </button>
                    <button 
                        onClick={() => setActiveTab('expenses')}
                        className={`relative z-10 w-1/2 py-2 text-sm transition-colors flex items-center justify-center gap-2 ${activeTab === 'expenses' ? 'font-bold text-gray-900 dark:text-white' : 'font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                    >
                        Expenses
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${activeTab === 'expenses' ? 'bg-primary text-background-dark' : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300'}`}>
                            {expenses.length}
                        </span>
                    </button>
                </div>

                {/* Expense List */}
                {activeTab === 'expenses' && (
                    <div className="space-y-3">
                        {expenses.map(expense => {
                            const payer = USERS[expense.payerId];
                            const isMe = payer.id === '1';
                            return (
                                <div key={expense.id} className="group bg-white dark:bg-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl p-4 flex items-center justify-between border border-gray-100 dark:border-gray-700 transition-all active:scale-[0.98]">
                                    <div className="flex items-center gap-4">
                                        <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${expense.iconBgClass} ${expense.iconColorClass}`}>
                                            <span className="material-icons-round text-2xl">{expense.icon}</span>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white text-base">{expense.title}</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">
                                                Paid by <span className={isMe ? "text-primary font-bold" : "text-gray-700 dark:text-gray-200 font-semibold"}>{isMe ? 'You' : payer.name.split(' ')[0]}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="block font-bold text-lg text-gray-900 dark:text-white">{expense.amount} <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 ml-0.5 align-top">EGP</span></span>
                                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">{expense.date}</span>
                                    </div>
                                </div>
                            )
                        })}

                        {/* Total Summary Card */}
                        <div className="mt-8 p-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 bg-transparent flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Expenses</span>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">{totalExpenses} <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-0.5">EGP</span></span>
                        </div>
                    </div>
                )}
                
                {activeTab === 'participants' && (
                    <div className="text-center py-10 text-gray-500">
                        Participants list goes here.
                    </div>
                )}
            </main>

            {/* Sticky Bottom Actions */}
            <footer className="fixed bottom-0 left-0 right-0 z-40 bg-background-light dark:bg-background-dark/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 pb-safe-bottom pt-4 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] lg:absolute">
                <div className="w-full flex flex-col gap-3 pb-4">
                    <button 
                        onClick={() => navigateTo('add_expense')}
                        className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 active:bg-gray-200 dark:active:bg-gray-700 transition-colors group"
                    >
                        <span className="material-icons-round text-gray-600 dark:text-gray-300 group-hover:text-primary transition-colors text-xl">add_circle_outline</span>
                        <span className="font-bold text-gray-700 dark:text-gray-200 group-hover:text-primary transition-colors">Add Expense</span>
                    </button>
                    <button 
                        onClick={() => navigateTo('settlement')}
                        className="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-[#0fd672] active:bg-[#0cc266] text-background-dark font-extrabold text-base shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
                    >
                        <span className="material-icons-round text-xl">receipt_long</span>
                        View Settlement
                    </button>
                </div>
            </footer>
        </div>
    );
}
