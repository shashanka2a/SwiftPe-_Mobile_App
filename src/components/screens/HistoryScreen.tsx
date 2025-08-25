"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  ArrowLeftRight, 
  Search, 
  Filter, 
  Download, 
  ExternalLink,
  Calendar,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface HistoryScreenProps {
  onNavigate: (screen: string) => void;
}

export function HistoryScreen({ onNavigate }: HistoryScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const transactions = [
    {
      id: 'tx_001',
      type: 'bridge',
      from: 'USDC',
      to: 'INR',
      fromAmount: '100.00',
      toAmount: '8,325.00',
      rate: '83.25',
      status: 'completed',
      date: '2025-08-25',
      time: '15:30',
      fee: '0.00',
      hash: '0x7f8d2c9a8e6b1f4d3a7c9e2b5f8d1a4c7e9b2f5d8a1c4e7b9f2d5a8c1e4b7f9d2'
    },
    {
      id: 'tx_002',
      type: 'bridge',
      from: 'USDC',
      to: 'INR',
      fromAmount: '250.00',
      toAmount: '20,812.50',
      rate: '83.25',
      status: 'completed',
      date: '2025-08-24',
      time: '09:15',
      fee: '0.00',
      hash: '0x8e9f3d0b9f7c2e5f4b8d0c3f6e9b2a5d8c1f4e7b0a3d6c9f2e5b8a1d4c7f0e3'
    },
    {
      id: 'tx_003',
      type: 'bridge',
      from: 'USDC',
      to: 'INR',
      fromAmount: '50.00',
      toAmount: '4,162.50',
      rate: '83.25',
      status: 'processing',
      date: '2025-08-23',
      time: '14:45',
      fee: '0.00',
      hash: '0x9f0e4c1d0a8f3b6e9c2f5a8d1b4e7c0a3f6b9e2d5c8f1a4b7e0c3d6f9a2e5b8'
    },
    {
      id: 'tx_004',
      type: 'bridge',
      from: 'USDC',
      to: 'INR',
      fromAmount: '75.00',
      toAmount: '6,243.75',
      rate: '83.25',
      status: 'failed',
      date: '2025-08-22',
      time: '11:20',
      fee: '0.00',
      hash: '0xa1f5d8c2e9b6f3a0d7c4e1b8f5a2d9c6e3b0f7a4d1c8e5b2f9a6d3c0e7b4f1a8'
    }
  ];

  const stats = {
    totalVolume: '₹39,543.75',
    totalTransactions: 15,
    successRate: '93.3%',
    avgAmount: '₹2,636.25'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'processing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredTransactions = transactions.filter(tx =>
    tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.hash.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 pb-40">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Transaction History</h1>
            <p className="text-slate-600">Track all your bridge transactions</p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 text-sm font-medium">Total Volume</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.totalVolume}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm font-medium">Success Rate</p>
                  <p className="text-2xl font-bold text-green-900">{stats.successRate}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardContent className="pt-4">
            <div className="flex space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search by transaction ID or hash..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Transactions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>All Transactions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredTransactions.map((tx, index) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <ArrowLeftRight className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {tx.fromAmount} {tx.from} → ₹{tx.toAmount}
                      </p>
                      <p className="text-sm text-slate-600">
                        Rate: ₹{tx.rate} per {tx.from}
                      </p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(tx.status)}>
                    {tx.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm text-slate-600 mb-3">
                  <div>
                    <p>Date: {tx.date}</p>
                    <p>Time: {tx.time}</p>
                  </div>
                  <div>
                    <p>Fee: ₹{tx.fee}</p>
                    <p>ID: {tx.id}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div className="flex items-center space-x-2 text-sm text-slate-500">
                    <span className="font-mono">{tx.hash.slice(0, 10)}...{tx.hash.slice(-8)}</span>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                    View Details
                  </Button>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Load More */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center"
      >
        <Button variant="outline" className="w-full">
          Load More Transactions
        </Button>
      </motion.div>
    </div>
  );
}