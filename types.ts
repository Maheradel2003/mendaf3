export type ScreenName = 'home' | 'outing_detail' | 'add_expense' | 'settlement';

export interface User {
    id: string;
    name: string;
    avatarUrl: string;
    initial: string;
    colorClass: string;
}

export interface OutingSummary {
    id: string;
    title: string;
    date: string;
    status: 'ACTIVE' | 'SETTLED';
    totalCost: number;
    userDebt: number; // positive means they owe, negative means owed to them
    icon: string;
    iconBgClass: string;
    participants: User[];
}

export interface Expense {
    id: string;
    title: string;
    amount: number;
    payerId: string;
    date: string;
    icon: string;
    iconColorClass: string;
    iconBgClass: string;
}

export interface ExpenseItem {
    id: string;
    name: string;
    amount: number;
    assignedToId: string;
}

export interface Balance {
    userId: string;
    paid: number;
    share: number;
    balance: number;
}

export interface SettlementPlan {
    id: string;
    fromUserId: string;
    toUserId: string;
    amount: number;
}