import React, { useState } from 'react';
import { ScreenName } from './types';
import HomeScreen from './screens/HomeScreen';
import OutingScreen from './screens/OutingScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import SettlementScreen from './screens/SettlementScreen';

export default function App() {
    const [currentScreen, setCurrentScreen] = useState<ScreenName>('home');
    const [selectedOutingId, setSelectedOutingId] = useState<string | null>(null);

    const navigateTo = (screen: ScreenName, params?: { outingId?: string }) => {
        if (params?.outingId) {
            setSelectedOutingId(params.outingId);
        }
        setCurrentScreen(screen);
        window.scrollTo(0, 0);
    };

    return (
        <div className="w-full h-full flex justify-center bg-black/5 dark:bg-black/20">
            {/* Mobile Container wrapper to ensure standard width on desktop */}
            <div className="w-full max-w-md bg-background-light dark:bg-background-dark min-h-screen relative shadow-2xl overflow-x-hidden flex flex-col">
                {currentScreen === 'home' && <HomeScreen navigateTo={navigateTo} />}
                {currentScreen === 'outing_detail' && <OutingScreen navigateTo={navigateTo} outingId={selectedOutingId} />}
                {currentScreen === 'add_expense' && <AddExpenseScreen navigateTo={navigateTo} />}
                {currentScreen === 'settlement' && <SettlementScreen navigateTo={navigateTo} />}
            </div>
        </div>
    );
}
