'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from '@/components/Navigation';
import { DashboardScreen } from '@/components/screens/DashboardScreen';
import { BridgeScreen } from '@/components/screens/BridgeScreen';
import { HistoryScreen } from '@/components/screens/HistoryScreen';
import { ProfileScreen } from '@/components/screens/ProfileScreen';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardScreen onNavigate={setCurrentScreen} />;
      case 'bridge':
        return <BridgeScreen onNavigate={setCurrentScreen} />;
      case 'history':
        return <HistoryScreen onNavigate={setCurrentScreen} />;
      case 'profile':
        return <ProfileScreen onNavigate={setCurrentScreen} />;
      default:
        return <DashboardScreen onNavigate={setCurrentScreen} />;
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: 50, scale: 0.98 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -50, scale: 0.98 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4
  };

  return (
    <>
      <Head>
        <title>SwiftPe - USDC to INR Bridge</title>
        <meta name="description" content="SwiftPe - Secure USDC to INR bridge with gasless transactions" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Mobile Container */}
        <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xl border-b border-gray-100 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-semibold text-lg">S</span>
                </div>
                <div>
                  <h1 className="font-semibold text-xl">SwiftPe</h1>
                  <p className="text-xs text-slate-500">USDC to INR</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-green-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-700 font-medium">Live</span>
              </div>
            </div>
          </div>

          {/* Screen Content with Animations */}
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={pageTransition}
                className="absolute inset-0 overflow-y-auto"
                style={{ paddingBottom: '120px' }}
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <Navigation currentScreen={currentScreen} onScreenChange={setCurrentScreen} />
        </div>
      </div>
    </>
  );
}