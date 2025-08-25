"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Home, ArrowLeftRight, Clock, User, Plus } from 'lucide-react';

interface NavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

const screens = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'bridge', label: 'Bridge', icon: ArrowLeftRight },
  { id: 'new-transaction', label: '', icon: Plus, isAction: true },
  { id: 'history', label: 'History', icon: Clock },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Navigation({ currentScreen, onScreenChange }: NavigationProps) {
  return (
    <Card className="fixed bottom-0 left-0 right-0 mx-4 mb-6 p-1 bg-white/95 backdrop-blur-xl border border-gray-100 shadow-xl">
      <div className="flex justify-around items-center relative">
        {screens.map((screen) => {
          const IconComponent = screen.icon;
          const isActive = currentScreen === screen.id;
          const isActionButton = screen.isAction;
          
          if (isActionButton) {
            return (
              <motion.button
                key={screen.id}
                onClick={() => onScreenChange('bridge')}
                className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg text-white"
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.1 }}
              >
                <IconComponent className="w-6 h-6" />
              </motion.button>
            );
          }
          
          return (
            <motion.button
              key={screen.id}
              onClick={() => onScreenChange(screen.id)}
              className={`relative flex flex-col items-center py-3 px-4 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'text-blue-600'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-blue-50 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className="relative z-10 flex flex-col items-center">
                <IconComponent className={`w-5 h-5 mb-1 ${isActive ? 'text-blue-600' : ''}`} />
                <span className={`text-xs font-medium ${isActive ? 'text-blue-600' : ''}`}>
                  {screen.label}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </Card>
  );
}