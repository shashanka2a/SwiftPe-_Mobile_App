"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ArrowUpRight, ArrowDownLeft, TrendingUp, Eye, EyeOff, Plus, ArrowLeftRight } from 'lucide-react';

interface DashboardScreenProps {
  onNavigate: (screen: string) => void;
}

export function DashboardScreen({ onNavigate }: DashboardScreenProps) {
  const [balanceVisible, setBalanceVisible] = React.useState(true);

  const recentTransactions = [
    {
      id: '1',
      type: 'bridge',
      from: 'USDC',
      to: 'INR',
      amount: '100.00',
      value: '₹8,325.00',
      status: 'completed',
      time: '2 hours ago'
    },
    {
      id: '2',
      type: 'bridge',
      from: 'USDC',
      to: 'INR',
      amount: '250.00',
      value: '₹20,812.50',
      status: 'completed',
      time: '1 day ago'
    },
    {
      id: '3',
      type: 'bridge',
      from: 'USDC',
      to: 'INR',
      amount: '50.00',
      value: '₹4,162.50',
      status: 'pending',
      time: '2 days ago'
    }
  ];

  return (
    <div className="p-6 space-y-6 pb-40">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
            <p className="text-slate-600">Manage your crypto-to-fiat bridge</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold">U</span>
          </div>
        </div>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-100 text-sm">Total Balance</p>
                <div className="flex items-center space-x-2">
                  {balanceVisible ? (
                    <h2 className="text-3xl font-bold">₹45,299.50</h2>
                  ) : (
                    <h2 className="text-3xl font-bold">••••••••</h2>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setBalanceVisible(!balanceVisible)}
                    className="text-white hover:bg-white/20 p-1 h-auto"
                  >
                    {balanceVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center text-green-200">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm">+12.5%</span>
                </div>
                <p className="text-blue-100 text-xs">This month</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/10 rounded-lg p-3">
                <p className="text-blue-100 text-xs">USDC Balance</p>
                <p className="text-white font-semibold">543.25 USDC</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="text-blue-100 text-xs">eINR Balance</p>
                <p className="text-white font-semibold">₹45,299.50</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => onNavigate('bridge')}
            className="h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <div className="flex flex-col items-center">
              <ArrowLeftRight className="w-5 h-5 mb-1" />
              <span className="text-sm">Bridge Now</span>
            </div>
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate('history')}
            className="h-16 border-slate-200 hover:bg-slate-50"
          >
            <div className="flex flex-col items-center">
              <Plus className="w-5 h-5 mb-1" />
              <span className="text-sm">Add Funds</span>
            </div>
          </Button>
        </div>
      </motion.div>

      {/* Exchange Rate */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-700 font-medium">Current Rate</p>
                <p className="text-2xl font-bold text-green-900">₹83.25</p>
                <p className="text-green-600 text-sm">per USDC</p>
              </div>
              <div className="text-right">
                <div className="flex items-center text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">+0.5%</span>
                </div>
                <p className="text-green-500 text-xs">24h change</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Transactions</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('history')}
                className="text-blue-600 hover:text-blue-700"
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTransactions.map((tx, index) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                onClick={() => onNavigate('history')}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <ArrowLeftRight className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {tx.from} → {tx.to}
                    </p>
                    <p className="text-sm text-slate-600">{tx.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">{tx.value}</p>
                  <Badge
                    variant={tx.status === 'completed' ? 'default' : 'secondary'}
                    className={tx.status === 'completed' ? 'bg-green-100 text-green-800' : ''}
                  >
                    {tx.status}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}