"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { TrendingUp, RefreshCw, ArrowRight, DollarSign, IndianRupee } from 'lucide-react';

interface QuoteScreenProps {
  onNext: () => void;
}

export function QuoteScreen({ onNext }: QuoteScreenProps) {
  const [usdcAmount, setUsdcAmount] = useState('');
  const [inrAmount, setInrAmount] = useState('');
  const [exchangeRate, setExchangeRate] = useState(83.25);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (usdcAmount && !isNaN(Number(usdcAmount))) {
      const calculated = (Number(usdcAmount) * exchangeRate).toFixed(2);
      setInrAmount(calculated);
    } else {
      setInrAmount('');
    }
  }, [usdcAmount, exchangeRate]);

  const handleGetQuote = () => {
    setLoading(true);
    setTimeout(() => {
      setExchangeRate(83.25 + (Math.random() - 0.5) * 0.5);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="p-6 space-y-8 pb-48">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Get Instant Quote
        </h1>
        <p className="text-slate-600">Convert USDC to INR at live market rates</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span>Live Exchange Rate</span>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Live
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-700 mb-1">
                ₹{exchangeRate.toFixed(2)}
              </div>
              <div className="text-sm text-green-600">per USDC</div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div 
        className="space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="space-y-3">
          <Label htmlFor="usdc-amount" className="text-slate-700">You Send</Label>
          <div className="relative">
            <Input
              id="usdc-amount"
              type="number"
              placeholder="0.00"
              value={usdcAmount}
              onChange={(e) => setUsdcAmount(e.target.value)}
              className="pr-20 text-xl h-16 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-300 transition-all duration-200"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mr-3 shadow-md">
                <DollarSign className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-slate-700">USDC</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <motion.div 
            className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg"
            animate={{ rotate: 180 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <ArrowRight className="w-5 h-5 text-blue-600 rotate-90" />
          </motion.div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="inr-amount" className="text-slate-700">You Receive</Label>
          <div className="relative">
            <Input
              id="inr-amount"
              type="text"
              placeholder="0.00"
              value={inrAmount}
              readOnly
              className="pr-20 text-xl h-16 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200 text-orange-900"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-600 to-orange-700 rounded-full flex items-center justify-center mr-3 shadow-md">
                <IndianRupee className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-orange-700">INR</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Button 
          onClick={handleGetQuote} 
          disabled={loading}
          variant="outline" 
          className="w-full h-12 border-slate-200 hover:bg-slate-50"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Updating Rate...' : 'Refresh Rate'}
        </Button>
        
        <Button 
          onClick={onNext}
          className="w-full h-14 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          disabled={!usdcAmount || !inrAmount}
        >
          Continue to KYC
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Processing Fee</span>
                <span className="font-semibold text-slate-900">₹0.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Network Fee</span>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  Gasless
                </Badge>
              </div>
              <div className="border-t border-blue-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900">Total You Receive</span>
                  <span className="font-bold text-xl text-green-600">₹{inrAmount}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}