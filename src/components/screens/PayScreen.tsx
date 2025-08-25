"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Wallet, Shield, Zap, CheckCircle2, CreditCard, ArrowRight, DollarSign, IndianRupee } from 'lucide-react';

interface PayScreenProps {
  onNext: () => void;
}

export function PayScreen({ onNext }: PayScreenProps) {
  const [walletConnected, setWalletConnected] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const handleConnectWallet = () => {
    setWalletConnected(true);
  };

  const handlePay = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentComplete(true);
      setTimeout(onNext, 2000);
    }, 3000);
  };

  return (
    <div className="p-6 space-y-8 pb-40">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Complete Payment
        </h1>
        <p className="text-slate-600">Secure USDC transfer with gasless technology</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-blue-600" />
              <span>Transaction Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">You&apos;re sending</span>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                  <DollarSign className="w-3 h-3 text-white" />
                </div>
                <span className="font-semibold text-lg">100.00 USDC</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-slate-600">You&apos;ll receive</span>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-orange-600 to-orange-700 rounded-full flex items-center justify-center">
                  <IndianRupee className="w-3 h-3 text-white" />
                </div>
                <span className="font-semibold text-lg text-green-600">₹8,325.00</span>
              </div>
            </div>
            
            <Separator className="bg-blue-200" />
            
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Exchange rate</span>
              <span className="font-medium">1 USDC = ₹83.25</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Network fee</span>
              <Badge className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200">
                <Zap className="w-3 h-3 mr-1" />
                Gasless
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <AnimatePresence mode="wait">
        {!walletConnected && (
          <motion.div
            key="connect-wallet"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Wallet className="w-5 h-5 text-purple-600" />
                  <span>Connect Wallet</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-8 border-2 border-dashed border-purple-300 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Wallet className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-purple-900 mb-2">Connect Circle Wallet</h3>
                  <p className="text-purple-700 mb-6">
                    Secure connection to proceed with payment
                  </p>
                  <Button 
                    onClick={handleConnectWallet} 
                    className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    Connect Circle Wallet
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span className="text-green-700">Bank-grade security & encryption</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                    <Zap className="w-5 h-5 text-yellow-600" />
                    <span className="text-yellow-700">Zero gas fees for transactions</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-700">Instant settlement & confirmation</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {walletConnected && !paymentComplete && (
          <motion.div
            key="wallet-connected"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Wallet className="w-5 h-5 text-green-600" />
                    <span>Circle Wallet</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Connected
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-green-200 shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-white font-semibold">CW</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">0x7d8f...9a2b</p>
                    <p className="text-slate-600">USDC Balance: 1,250.00</p>
                  </div>
                </div>

                <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
                  <CardContent className="pt-4">
                    <p className="text-yellow-800">
                      <strong>Gasless Transaction:</strong> No ETH required for gas fees. Transaction powered by meta-transactions.
                    </p>
                  </CardContent>
                </Card>

                <Button
                  onClick={handlePay}
                  disabled={paymentProcessing}
                  className="w-full h-14 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {paymentProcessing ? (
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing Payment...</span>
                    </div>
                  ) : (
                    <>
                      Confirm Payment
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {paymentComplete && (
          <motion.div
            key="payment-complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="text-center py-8 space-y-6">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-green-900 mb-2">Payment Successful!</h3>
                  <p className="text-green-700">
                    Your USDC has been sent. Bridging to INR now...
                  </p>
                </div>
                <motion.div
                  className="w-full bg-green-200 rounded-full h-2"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                >
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"></div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}