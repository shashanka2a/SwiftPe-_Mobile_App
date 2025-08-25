"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { CheckCircle2, Download, Share2, Copy, ArrowDownToLine, Banknote, Trophy, DollarSign, IndianRupee } from 'lucide-react';

interface PayoutScreenProps {
  onNext: () => void;
}

export function PayoutScreen({ onNext }: PayoutScreenProps) {
  const [receiptDownloaded, setReceiptDownloaded] = useState(false);

  const handleDownloadReceipt = () => {
    setReceiptDownloaded(true);
    setTimeout(() => setReceiptDownloaded(false), 2000);
  };

  const handleCopyTxId = () => {
    navigator.clipboard.writeText('0x7f8d2c9a8e6b1f4d3a7c9e2b5f8d1a4c7e9b2f5d8a1c4e7b9f2d5a8c1e4b7f9d2');
  };

  return (
    <div className="p-6 space-y-8 pb-48">
      <motion.div 
        className="text-center space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="relative"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
        >
          <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <motion.div
            className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1, type: "spring" }}
          >
            <Trophy className="w-4 h-4 text-white" />
          </motion.div>
        </motion.div>
        
        <div>
          <h1 className="text-3xl font-semibold mb-3 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Payment Complete!
          </h1>
          <p className="text-slate-600">Your eINR has been successfully received</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-50 border-green-200 shadow-lg">
          <CardContent className="pt-8 pb-6">
            <div className="text-center space-y-4">
              <motion.div
                className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                ₹8,325.00
              </motion.div>
              <div className="text-green-700 font-medium">eINR Received</div>
              <Badge className="bg-green-100 text-green-800 border-green-200 px-4 py-1">
                <Banknote className="w-3 h-3 mr-1" />
                Instant Settlement
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="bg-gradient-to-r from-slate-50 to-gray-50 border-slate-200">
          <CardHeader>
            <CardTitle>Transaction Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Original Amount</span>
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">100.00 USDC</span>
                </div>
              </div>
              
              <div className="flex justify-between">
                <span className="text-slate-600">Exchange Rate</span>
                <span className="font-medium">1 USDC = ₹83.25</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-slate-600">Processing Fee</span>
                <span className="text-green-600 font-medium">₹0.00</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-slate-600">Network Fee</span>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  Gasless
                </Badge>
              </div>
              
              <Separator className="bg-slate-200" />
              
              <div className="flex justify-between items-center text-lg">
                <span className="font-semibold text-slate-900">Total Received</span>
                <div className="flex items-center space-x-2">
                  <IndianRupee className="w-5 h-5 text-green-600" />
                  <span className="font-bold text-green-600">₹8,325.00</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Transaction ID</span>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm">0x7f8d...9d2</span>
                  <Button variant="ghost" size="sm" onClick={handleCopyTxId} className="h-8 w-8 p-0">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <span className="text-slate-600">Date & Time</span>
                <span className="font-medium">Aug 25, 2025 at 3:15 PM</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-slate-600">Settlement Time</span>
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                  Instant
                </Badge>
              </div>
              
              <div className="flex justify-between">
                <span className="text-slate-600">Status</span>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Completed
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Banknote className="w-5 h-5 text-blue-600" />
              <span>eINR Wallet</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-blue-200">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-md">
                <IndianRupee className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Digital Rupee Wallet</p>
                <p className="text-slate-600">Balance: ₹8,325.00</p>
              </div>
            </div>
            
            <div className="text-slate-600 space-y-2">
              <p>Your eINR is now available. You can:</p>
              <ul className="space-y-1">
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>Transfer to bank account</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>Use for online payments</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>Convert back to crypto</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div 
        className="space-y-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <Button
          onClick={handleDownloadReceipt}
          variant="outline"
          className="w-full h-12 border-slate-200 hover:bg-slate-50"
          disabled={receiptDownloaded}
        >
          {receiptDownloaded ? (
            <>
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Downloaded
            </>
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" />
              Download Receipt
            </>
          )}
        </Button>
        
        <Button variant="outline" className="w-full h-12 border-slate-200 hover:bg-slate-50">
          <Share2 className="w-4 h-4 mr-2" />
          Share Transaction
        </Button>
        
        <Button className="w-full h-14 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
          <ArrowDownToLine className="w-5 h-5 mr-2" />
          Transfer to Bank Account
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-slate-900 mb-3">What&apos;s Next?</h4>
            <ul className="text-slate-600 space-y-2">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Your eINR is ready to use instantly</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Transfer to bank account (₹0 fee)</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Use for payments across 10M+ merchants</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Earn 4% APY on your eINR balance</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}