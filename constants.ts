import { User, OutingSummary, Expense, Balance, SettlementPlan } from './types';

export const USERS: Record<string, User> = {
    '1': { id: '1', name: 'You (Ahmed)', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJscCagR4SZonfTVH8o3F4WTci2MKwylXrDdnsEQwoJOecPHyqFKPylietEn9Te_7E8bIaLC2NTbVDgt5dw4vaK8sB2bd2DmMPSUF6HkDnByTLZWOBwH8ukQKytJVv7UxOK6R_w5sbTAQYT4ReScml45UvxhWYD67dHtTApqEMU6e-bYiF3XsiKs3BVFJeMARcAlwQ8SfWkzOXCCJcS4Sm55VfQRUJPYgQciGmiwXZYTE9frp4yU6YlY2-ulsiIAAas49P3k80-3I', initial: 'A', colorClass: 'bg-slate-700' },
    '2': { id: '2', name: 'Sara', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUI9HIuZ_Om4nqQnD44nn3uT3PNaxS6SrHCUDJXJWXyVtv05_O5EbSJniCw0h48syzqDuih2DRRmzVfOv2TL0oINx4NM4B3m02w3eFxIp66MWiO-33ADIROJmgOHppt6GnaekoyzGFMlnGYWtjDldoarnM7LY1eGt_H-V7uW9oCyhyMXU86bKmjogLz2ao6187v8r11iefiswzruIy6GCtwZQQWPHZNEz-hhnQZhjgYaD2pDi_PZK3LdcWsg9v5ETos1d9PRuyxNE', initial: 'S', colorClass: 'bg-purple-500' },
    '3': { id: '3', name: 'Omar', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCed5_Q76Sg7NKlsbObTmnCBPTDrtacml-Ni-N7ODWafNLHU_VjJnDEDVFy8oS9qBluWI1GAVCTlB3RN9yI4_9X3OCepqHG-9nBMbsJT_7X04jO4AWiXOY-W0R8q0N9wvBCB0qASMCvLUoMI-kypkB4qV5XesgqM7aqAEpOGfsOfOWJzbKS2z8WO65YtdHw-g4avDR1h0C_MmmTg32mOLW2DhyAq7OzV2mTS5BfAq1pngzweu5hWSpos3lqOf3cJn5FxwgNnDpeCEU', initial: 'O', colorClass: 'bg-blue-500' },
    '4': { id: '4', name: 'Mohamed', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAErwO8vujcmmF_jlJHARAPYfTanEEu2JBt_9f4O7L05Orh9ddKCKGt1S4vMkqwtruDQph-A_9O5xjqXz2QlSIqWBRMYSULUzRfoqqqGu74Jln9jB91jxn_CRCjjGcqtIZoPaHfvruW8dZ-ww7UjwcQFUnEtgcIHc0CzdO4TSkTRHIHSPcxVqsl4mzUZkXCk-q9vTiwwIh-K-iW1ZoZPVUE1V2rwhuyEl96BpZPg4mWadDNK4Efgtt06LiNoYzvlXZRdy_DoSi-1Tc', initial: 'M', colorClass: 'bg-emerald-600' },
    '5': { id: '5', name: 'Nour', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB08BIpEnk3pt4982mDGFTAw5tvT_4Fr4TIR7_n7r-TDv_s9muHqNlHT4c22f79L4Wh0Xjf2pdaTHSIyj-uEyBKk70smzUjV1rrTEFfLS9GWkKpQEV8m5dsKtYPrb6d0hfAJ2_9C4WJ9VRw44VBdlM-Cl0orFD1Ts2MqTCLlairqIC34xTTpSSLVzih2j7klyGCVNy9ZkccZ566riYHLITnaahmoJh8xEwwSRHVA8JatwZ-nMLQfY8ckrLZZw8YHxu9bbHG6Oz0jgE', initial: 'N', colorClass: 'bg-pink-500' }
};

export const RECENT_OUTINGS: OutingSummary[] = [
    {
        id: 'o1',
        title: 'Sahel Trip Weekend',
        date: 'Oct 24, 2023',
        status: 'ACTIVE',
        totalCost: 4500,
        userDebt: 450, // owes
        icon: '🏖️',
        iconBgClass: 'bg-orange-500/20 text-orange-500',
        participants: [USERS['4'], USERS['5'], USERS['3'], USERS['1'], USERS['2']]
    },
    {
        id: 'o2',
        title: 'Friday Pizza Night',
        date: 'Last Friday',
        status: 'ACTIVE',
        totalCost: 850,
        userDebt: -210, // owed
        icon: '🍕',
        iconBgClass: 'bg-purple-500/20 text-purple-500',
        participants: [USERS['1'], USERS['2']]
    },
    {
        id: 'o3',
        title: 'Fuel & Snacks',
        date: 'Sep 15, 2023',
        status: 'SETTLED',
        totalCost: 320,
        userDebt: 0,
        icon: '⛽',
        iconBgClass: 'bg-blue-500/20 text-blue-500',
        participants: [USERS['3'], USERS['4'], USERS['1']]
    },
    {
        id: 'o4',
        title: 'Mom\'s Gift',
        date: 'Sep 01, 2023',
        status: 'SETTLED',
        totalCost: 2100,
        userDebt: 0,
        icon: '🎁',
        iconBgClass: 'bg-pink-500/20 text-pink-500',
        participants: [USERS['1'], USERS['2'], USERS['3'], USERS['4'], USERS['5']]
    }
];

export const MOCK_EXPENSES: Expense[] = [
    {
        id: 'e1',
        title: 'Restaurant',
        amount: 450,
        payerId: '4', // Mohamed (or Ahmed in the screenshot it says paid by Ahmed, let's use Ahmed '1')
        date: 'Yesterday',
        icon: 'restaurant',
        iconColorClass: 'text-orange-400',
        iconBgClass: 'bg-orange-500/20'
    },
    {
        id: 'e2',
        title: 'Uber',
        amount: 120,
        payerId: '2', // Sara
        date: 'Oct 24',
        icon: 'directions_car',
        iconColorClass: 'text-blue-400',
        iconBgClass: 'bg-blue-500/20'
    },
    {
        id: 'e3',
        title: 'Cafe',
        amount: 85,
        payerId: '1', // You
        date: 'Oct 24',
        icon: 'coffee',
        iconColorClass: 'text-primary',
        iconBgClass: 'bg-primary/20'
    }
];

export const MOCK_BALANCES: Balance[] = [
    { userId: '4', paid: 1500, share: 612, balance: 888 },
    { userId: '1', paid: 0, share: 612, balance: -612 },
    { userId: '2', paid: 450, share: 612, balance: -162 },
    { userId: '3', paid: 500, share: 614, balance: -114 }
];

export const MOCK_SETTLEMENTS: SettlementPlan[] = [
    { id: 's1', fromUserId: '1', toUserId: '4', amount: 612 },
    { id: 's2', fromUserId: '2', toUserId: '4', amount: 162 },
    { id: 's3', fromUserId: '3', toUserId: '4', amount: 114 },
];
