"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { 
  ArrowLeftRight, 
  TrendingUp, 
  RefreshCw, 
  ArrowRight, 
  DollarSign, 
  IndianRupee,
  Wallet,
  Shield,
  Zap,
  CheckCircle2,
  AlertCircle,
  Clock
} from 'lucide-react';

interface BridgeScreenProps {
  onNavigate: (screen: string) => void;
}

export function BridgeScreen({ onNavigate }: BridgeScreenProps) {
  const [fromAmount, setFromAmount] = useState('100');
  const [toAmount, setToAmount] = useState('8325.00');
  const [exchangeRate, setExchangeRate] = useState(83.25);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Enter Amount',
    'Review Details', 
    'Connect Wallet',
    'Confirm Transaction',
    'Processing'
  ];

  const updateToAmount = (amount: string) => {
    const numAmount = parseFloat(amount) || 0;
    setToAmount((numAmount * exchangeRate).toFixed(2));
  };

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    updateToAmount(value);
  };

  const handleMaxClick = () => {
    const maxAmount = '543.25'; // Available USDC balance
    setFromAmount(maxAmount);
    updateToAmount(maxAmount);
  };

  const handleSwapCurrencies = () => {
    // In a real app, this would swap between USDC->INR and INR->USDC
  };

  const handleContinue = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
    
    if (currentStep === 3) {
      setIsProcessing(true);
      // Simulate processing
      setTimeout(() => {
        onNavigate('history');
      }, 3000);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onNavigate('dashboard');
    }
  };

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
            <h1 className="text-2xl font-semibold text-slate-900">SwiftPe Bridge</h1>
            <p className="text-slate-600">Convert USDC to INR instantly</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleBack}>
            ← Back
          </Button>
        </div>
      </motion.div>

      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-blue-700">
                Step {currentStep + 1} of {steps.length}
              </span>
              <span className="text-sm text-blue-600">{steps[currentStep]}</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* Step 1: Enter Amount */}
        {currentStep === 0 && (
          <motion.div
            key="enter-amount"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ArrowLeftRight className="w-5 h-5 text-blue-600" />
                  <span>Bridge Amount</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* From Currency */}
                <div className="space-y-3">
                  <Label>From (USDC)</Label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                        <DollarSign className="w-3 h-3 text-white" />
                      </div>
                      <span className="font-medium">USDC</span>
                    </div>
                    <Input
                      type="number"
                      value={fromAmount}
                      onChange={(e) => handleFromAmountChange(e.target.value)}
                      className="pl-20 pr-16 h-14 text-lg font-semibold"
                      placeholder="0.00"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleMaxClick}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-blue-600 hover:text-blue-700"
                    >
                      MAX
                    </Button>
                  </div>
                  <p className="text-sm text-slate-600">Available: 543.25 USDC</p>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSwapCurrencies}
                    className="rounded-full w-10 h-10 p-0"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </Button>
                </div>

                {/* To Currency */}
                <div className="space-y-3">
                  <Label>To (INR)</Label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-orange-600 to-orange-700 rounded-full flex items-center justify-center">
                        <IndianRupee className="w-3 h-3 text-white" />
                      </div>
                      <span className="font-medium">INR</span>
                    </div>
                    <Input
                      value={`₹${toAmount}`}
                      readOnly
                      className="pl-20 h-14 text-lg font-semibold bg-slate-50"
                    />
                  </div>
                </div>

                {/* Exchange Rate */}
                <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                  <CardContent className="pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-700 font-medium">Exchange Rate</p>
                        <p className="text-2xl font-bold text-green-900">₹{exchangeRate}</p>
                        <p className="text-green-600 text-sm">per USDC</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-green-600">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">+0.5%</span>
                        </div>
                        <p className="text-green-500 text-xs">24h change</p>
                        <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700 p-0 h-auto mt-1">
                          <RefreshCw className="w-3 h-3 mr-1" />
                          Refresh
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button
                  onClick={handleContinue}
                  disabled={!fromAmount || parseFloat(fromAmount) <= 0}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step 2: Review Details */}
        {currentStep === 1 && (
          <motion.div
            key="review-details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Review Transaction</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-slate-50 rounded-lg p-4 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">You&apos;re sending</span>
                    <span className="font-semibold">{fromAmount} USDC</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">You&apos;ll receive</span>
                    <span className="font-semibold text-green-600">₹{toAmount}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-slate-600">Exchange rate</span>
                    <span className="font-medium">1 USDC = ₹{exchangeRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Network fee</span>
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      <Zap className="w-3 h-3 mr-1" />
                      Gasless
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Processing time</span>
                    <span className="font-medium">~2 minutes</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button variant="outline" onClick={handleBack} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={handleContinue} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600">
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step 3: Connect Wallet */}
        {currentStep === 2 && (
          <motion.div
            key="connect-wallet"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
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
                  <h3 className="font-semibold text-purple-900 mb-2">Connect Your Wallet</h3>
                  <p className="text-purple-700 mb-6">
                    Connect your wallet to proceed with the transaction
                  </p>
                  <Button 
                    onClick={handleContinue}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    Connect Wallet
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

        {/* Step 4: Confirm Transaction */}
        {currentStep === 3 && (
          <motion.div
            key="confirm-transaction"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Wallet className="w-5 h-5 text-green-600" />
                    <span>Wallet Connected</span>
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
                    <p className="text-slate-600">USDC Balance: 543.25</p>
                  </div>
                </div>

                <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div className="text-yellow-800">
                        <p className="font-medium mb-2">Final Confirmation</p>
                        <p className="text-sm">
                          You&apos;re about to bridge {fromAmount} USDC to ₹{toAmount}. 
                          This action cannot be undone.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button
                  onClick={handleContinue}
                  className="w-full h-14 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Confirm Transaction
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step 5: Processing */}
        {currentStep === 4 && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
              <CardContent className="text-center py-8 space-y-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <motion.div
                    className="w-8 h-8 border-3 border-white border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">Processing Transaction</h3>
                  <p className="text-blue-700">
                    Your bridge transaction is being processed. This usually takes 1-2 minutes.
                  </p>
                </div>
                <div className="flex items-center justify-center space-x-2 text-blue-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">Estimated time: ~2 minutes</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}