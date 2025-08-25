"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { AlertCircle, Upload, Check, Smartphone, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

interface KYCStep {
  id: string;
  title: string;
  status: 'pending' | 'completed' | 'current';
}

interface KYCScreenProps {
  onNext: () => void;
}

export function KYCScreen({ onNext }: KYCScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [documentUploaded, setDocumentUploaded] = useState(false);

  const steps: KYCStep[] = [
    { id: 'phone', title: 'Phone Verification', status: currentStep > 0 ? 'completed' : 'current' },
    { id: 'document', title: 'Document Upload', status: currentStep > 1 ? 'completed' : currentStep === 1 ? 'current' : 'pending' },
    { id: 'review', title: 'Review & Approve', status: currentStep > 2 ? 'completed' : currentStep === 2 ? 'current' : 'pending' },
  ];

  const handleSendOTP = () => {
    if (phoneNumber.length === 10) {
      setOtpSent(true);
    }
  };

  const handleVerifyOTP = () => {
    if (otp === '123456') {
      setCurrentStep(1);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setDocumentUploaded(true);
      setTimeout(() => setCurrentStep(2), 1000);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="p-6 space-y-8 pb-48">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          KYC Verification
        </h1>
        <p className="text-slate-600">Complete verification to secure your account</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700">Verification Progress</span>
                <span className="font-semibold text-blue-600">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-3 bg-blue-100" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div 
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
              step.status === 'current' 
                ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 shadow-md' 
                : step.status === 'completed'
                ? 'bg-green-50 border border-green-200'
                : 'bg-slate-50 border border-slate-200'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                step.status === 'completed'
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg'
                  : step.status === 'current'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {step.status === 'completed' ? (
                <Check className="w-5 h-5" />
              ) : (
                <span className="font-semibold">{index + 1}</span>
              )}
            </div>
            <div className="flex-1">
              <span className={`font-medium ${
                step.status === 'current' ? 'text-blue-700' : 
                step.status === 'completed' ? 'text-green-700' : 'text-slate-500'
              }`}>
                {step.title}
              </span>
            </div>
            {step.status === 'completed' && (
              <Badge className="bg-green-100 text-green-800 border-green-200">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Done
              </Badge>
            )}
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div
            key="phone-verification"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Smartphone className="w-5 h-5 text-blue-600" />
                  <span>Phone Verification</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="phone">Mobile Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    maxLength={10}
                    className="h-12 text-lg"
                  />
                </div>

                {!otpSent && (
                  <Button
                    onClick={handleSendOTP}
                    disabled={phoneNumber.length !== 10}
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Send OTP
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}

                {otpSent && (
                  <motion.div 
                    className="space-y-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                      <p className="text-green-700 font-medium">
                        OTP sent to +91 {phoneNumber}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="otp">Enter OTP</Label>
                      <Input
                        id="otp"
                        type="text"
                        placeholder="123456"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                        className="h-12 text-lg text-center"
                      />
                    </div>

                    <Button
                      onClick={handleVerifyOTP}
                      disabled={otp.length !== 6}
                      className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      Verify OTP
                      <Check className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div
            key="document-upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  <span>Document Upload</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-8 border-2 border-dashed border-purple-300 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50">
                  <Upload className="w-16 h-16 mx-auto text-purple-400 mb-4" />
                  <p className="text-purple-700 font-medium mb-4">
                    Upload Aadhaar Card or PAN Card
                  </p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="document-upload"
                  />
                  <label htmlFor="document-upload">
                    <Button variant="outline" className="cursor-pointer border-purple-300 text-purple-700 hover:bg-purple-50">
                      Choose File
                    </Button>
                  </label>
                </div>

                {documentUploaded && (
                  <motion.div 
                    className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <Check className="w-6 h-6 text-green-600" />
                    <span className="text-green-700 font-medium">Document uploaded successfully</span>
                  </motion.div>
                )}

                <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
                  <CardContent className="pt-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div className="text-yellow-700">
                        <p className="font-medium mb-2">Document Requirements:</p>
                        <ul className="space-y-1">
                          <li>• Clear, readable image</li>
                          <li>• All corners visible</li>
                          <li>• File size under 5MB</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="verification-complete"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="text-center py-8 space-y-6">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-green-900 mb-2">Verification Complete!</h3>
                  <p className="text-green-700">
                    Your documents are being reviewed. You&apos;ll be notified within 24 hours.
                  </p>
                </div>
                <Button 
                  onClick={onNext}
                  className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  Continue to Payment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}