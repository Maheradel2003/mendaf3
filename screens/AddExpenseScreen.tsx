import React, { useState, useMemo } from 'react';
import { ScreenName, ExpenseItem } from '../types';
import { USERS } from '../constants';

interface Props {
    navigateTo: (screen: ScreenName) => void;
}

export default function AddExpenseScreen({ navigateTo }: Props) {
    const [title, setTitle] = useState('');
    const [payerId, setPayerId] = useState('1');
    const [splitType, setSplitType] = useState<'personal' | 'shared'>('personal');
    
    // Initial dynamic items based on the screenshot
    const [items, setItems] = useState<ExpenseItem[]>([
        { id: '1', name: 'Chicken Caesar Salad', amount: 145.00, assignedToId: '2' },
        { id: '2', name: 'Beef Burger Double', amount: 180.00, assignedToId: '1' }
    ]);

    const totalAmount = useMemo(() => {
        return items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    }, [items]);

    const handleAddItem = () => {
        setItems([...items, { id: Date.now().toString(), name: '', amount: 0, assignedToId: '' }]);
    };

    const handleRemoveItem = (id: string) => {
        setItems(items.filter(item => item.id !== id));
    };

    const updateItem = (id: string, field: keyof ExpenseItem, value: any) => {
        setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const payer = USERS[payerId];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5 px-4 h-16 flex items-center justify-between">
                <button onClick={() => navigateTo('outing_detail')} className="p-2 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400 transition-colors">
                    <span className="material-icons-round text-2xl">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold tracking-tight">Add New Expense</h1>
                <button className="p-2 -mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400 transition-colors opacity-0 pointer-events-none">
                    <span className="material-icons-round text-2xl">more_vert</span>
                </button>
            </header>

            {/* Main Content */}
            <main className="flex-1 px-4 py-6 w-full space-y-6 pb-32">
                {/* Expense Details Card */}
                <div className="bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-white/5 space-y-5">
                    
                    {/* Expense Name Input */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400" htmlFor="expense-name">What is this for?</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <span className="material-icons-round text-xl">receipt_long</span>
                            </span>
                            <input 
                                id="expense-name" 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 rounded-xl bg-gray-50 dark:bg-background-dark/50 border border-gray-200 dark:border-white/10 focus:border-primary focus:ring-1 focus:ring-primary placeholder-gray-400 dark:placeholder-gray-600 text-sm transition-all shadow-sm outline-none text-slate-900 dark:text-white" 
                                placeholder="e.g., Friday Dinner, Uber to Airport" 
                            />
                        </div>
                    </div>

                    {/* Payer Select (Simplified custom styled select for prototype) */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">Who paid?</label>
                        <div className="relative">
                            <div className="relative w-full bg-gray-50 dark:bg-background-dark/50 rounded-xl py-3 pl-3 pr-10 text-left cursor-pointer focus-within:ring-1 focus-within:ring-primary focus-within:border-primary shadow-sm flex items-center gap-3 border border-gray-200 dark:border-white/10 transition-colors">
                                <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white overflow-hidden shrink-0">
                                    <img src={payer.avatarUrl} alt={payer.name} className="h-full w-full object-cover" />
                                </div>
                                <select 
                                    value={payerId}
                                    onChange={(e) => setPayerId(e.target.value)}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                >
                                    {Object.values(USERS).map(u => (
                                        <option key={u.id} value={u.id}>{u.name}</option>
                                    ))}
                                </select>
                                <span className="block truncate font-medium">{payer.name}</span>
                                <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                    <span className="material-icons-round text-gray-400">expand_more</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Category Toggle */}
                    <div className="space-y-2 pt-2">
                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Split Type</label>
                        <div className="grid grid-cols-2 bg-gray-100 dark:bg-background-dark/80 p-1.5 rounded-xl gap-1">
                            <button 
                                onClick={() => setSplitType('personal')}
                                className={`relative flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition-all ${splitType === 'personal' ? 'bg-white dark:bg-primary text-gray-900 dark:text-background-dark shadow-sm ring-1 ring-black/5 dark:ring-0' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
                            >
                                <span className="material-icons-round text-base">list_alt</span>
                                Personal Items
                            </button>
                            <button 
                                onClick={() => setSplitType('shared')}
                                className={`relative flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition-all ${splitType === 'shared' ? 'bg-white dark:bg-primary text-gray-900 dark:text-background-dark shadow-sm ring-1 ring-black/5 dark:ring-0' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-white/5'}`}
                            >
                                <span className="material-icons-round text-base">groups</span>
                                Shared Equal
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 ml-1">
                            {splitType === 'personal' ? 'Each person pays for exactly what they ordered.' : 'Total cost is split evenly among selected participants.'}
                        </p>
                    </div>
                </div>

                {/* Dynamic Items Section */}
                {splitType === 'personal' && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-1">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Items Breakdown</h3>
                            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-md font-bold">{items.length} items added</span>
                        </div>

                        {items.map((item, index) => {
                            const assignee = item.assignedToId ? USERS[item.assignedToId] : null;
                            
                            return (
                                <div key={item.id} className={`bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-white/5 relative group ${!item.name && index === items.length -1 ? 'animate-pulse border-primary/30' : ''}`}>
                                    <button 
                                        onClick={() => handleRemoveItem(item.id)}
                                        className="absolute -right-2 -top-2 bg-red-500 text-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100 z-10"
                                    >
                                        <span className="material-icons-round text-sm block">close</span>
                                    </button>
                                    
                                    <div className="flex gap-3">
                                        <div className="flex-1 space-y-3">
                                            <input 
                                                type="text" 
                                                value={item.name}
                                                onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                                                className="block w-full bg-transparent border-0 border-b border-gray-200 dark:border-white/10 p-0 pb-1 text-sm focus:ring-0 focus:border-primary font-medium placeholder-gray-400 outline-none text-slate-900 dark:text-white" 
                                                placeholder="Item Name" 
                                                autoFocus={!item.name && index === items.length - 1}
                                            />
                                            
                                            <div className="flex items-center gap-2 relative">
                                                <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 overflow-hidden ${assignee ? '' : 'bg-gray-200 dark:bg-white/10 text-gray-400'}`}>
                                                    {assignee ? (
                                                        <img src={assignee.avatarUrl} alt={assignee.name} className="h-full w-full object-cover" />
                                                    ) : (
                                                        <span className="material-icons-round text-xs">person</span>
                                                    )}
                                                </div>
                                                <select 
                                                    value={item.assignedToId}
                                                    onChange={(e) => updateItem(item.id, 'assignedToId', e.target.value)}
                                                    className="block w-full bg-transparent border-none p-0 text-xs text-gray-500 dark:text-gray-400 focus:ring-0 cursor-pointer outline-none appearance-none"
                                                >
                                                    <option value="" disabled>Assign user...</option>
                                                    {Object.values(USERS).map(u => (
                                                        <option key={u.id} value={u.id}>Assigned to {u.name.split(' ')[0]}</option>
                                                    ))}
                                                </select>
                                                <span className="material-icons-round text-[14px] text-gray-400 absolute right-0 pointer-events-none">expand_more</span>
                                            </div>
                                        </div>
                                        
                                        <div className="w-24 shrink-0">
                                            <div className="relative">
                                                <input 
                                                    type="number" 
                                                    value={item.amount || ''}
                                                    onChange={(e) => updateItem(item.id, 'amount', parseFloat(e.target.value))}
                                                    className="block w-full text-right bg-gray-50 dark:bg-background-dark/80 rounded-lg border border-transparent focus:border-primary focus:ring-1 focus:ring-primary py-2 pr-8 pl-2 text-sm font-bold tabular-nums outline-none text-slate-900 dark:text-white transition-colors" 
                                                    placeholder="0.00" 
                                                />
                                                <span className="absolute right-2 top-2 text-xs text-gray-400 font-medium pt-0.5 pointer-events-none">EGP</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}

                        {/* Add Item Button */}
                        <button 
                            onClick={handleAddItem}
                            className="w-full py-3 border border-dashed border-gray-300 dark:border-white/20 rounded-xl flex items-center justify-center gap-2 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary dark:hover:text-primary transition-all group"
                        >
                            <div className="bg-gray-200 dark:bg-white/10 rounded-full p-1 group-hover:bg-primary group-hover:text-background-dark transition-colors">
                                <span className="material-icons-round text-sm block">add</span>
                            </div>
                            <span className="font-semibold text-sm">Add Another Item</span>
                        </button>
                    </div>
                )}
            </main>

            {/* Sticky Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-background-dark/95 backdrop-blur-lg border-t border-gray-200 dark:border-white/5 z-40 lg:absolute">
                <div className="w-full flex flex-col gap-3">
                    {/* Running Total Summary */}
                    <div className="flex justify-between items-end px-1 mb-1">
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Total Expense</span>
                        <div className="text-right">
                            <span className="text-2xl font-extrabold text-slate-800 dark:text-white tabular-nums tracking-tight">
                                {totalAmount.toFixed(2)}
                            </span>
                            <span className="text-sm font-bold text-gray-500 dark:text-gray-400 ml-1">EGP</span>
                        </div>
                    </div>
                    
                    {/* Save Button */}
                    <button onClick={() => navigateTo('outing_detail')} className="w-full bg-primary hover:bg-emerald-400 text-background-dark font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-base">
                        <span className="material-icons-round">check</span>
                        Save Expense
                    </button>
                </div>
            </div>
        </div>
    );
}
