import React from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentTrack } from '../../features/player/playerSlice';
import TopNav from './TopNav';
import BottomPlayer from './BottomPlayer';
import MobileBottomNav from './MobileBottomNav';
// IMPORT MODALS
import LoginModal from '../../features/auth/LoginModal';
import RegisterModal from '../../features/auth/RegisterModal';

const AppShell = () => {
    const currentTrack = useSelector(selectCurrentTrack);

    return (
        <div className="flex flex-col min-h-screen bg-base-100">
            {/* GLOBAL MODALS - Must be present to show up */}
            <LoginModal />
            <RegisterModal />

            {/* Sticky Top Nav */}
            <TopNav />

            {/* Main Content Area */}
            <main className={`
                flex-1 p-4 md:p-6 w-full max-w-screen-2xl mx-auto
                transition-all duration-300
                ${currentTrack ? 'pb-36 lg:pb-24' : 'pb-20 lg:pb-8'}
            `}>
                <Outlet />
            </main>

            {/* Fixed Elements */}
            <BottomPlayer />
            <MobileBottomNav />
        </div>
    );
};

export default AppShell;