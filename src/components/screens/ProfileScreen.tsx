"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Settings, 
  LogOut,
  Edit,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Copy,
  ExternalLink
} from 'lucide-react';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  const userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    kycStatus: 'verified',
    memberSince: 'March 2024',
    totalTransactions: 47,
    totalVolume: '₹2,45,670',
    walletAddress: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
    apiKey: 'sk_live_51H7...'
  };

  const menuItems = [
    {
      icon: Shield,
      title: 'Security Settings',
      description: 'Manage your account security',
      action: () => {},
      badge: null
    },
    {
      icon: CreditCard,
      title: 'Payment Methods',
      description: 'Manage cards and bank accounts',
      action: () => {},
      badge: null
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Configure your preferences',
      action: () => {},
      badge: null
    },
    {
      icon: Settings,
      title: 'App Settings',
      description: 'Customize your experience',
      action: () => {},
      badge: null
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="p-6 space-y-6 pb-40">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold">{userProfile.name}</h2>
                <p className="text-blue-100">{userProfile.email}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge className="bg-green-500/20 text-green-200 border-green-400/30">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    KYC Verified
                  </Badge>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <Edit className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{userProfile.totalTransactions}</p>
                <p className="text-blue-100 text-sm">Transactions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{userProfile.totalVolume}</p>
                <p className="text-blue-100 text-sm">Total Volume</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">4.9</p>
                <p className="text-blue-100 text-sm">Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Account Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label className="text-sm text-slate-600">Full Name</Label>
                <Input value={userProfile.name} readOnly className="mt-1" />
              </div>
              <div>
                <Label className="text-sm text-slate-600">Email Address</Label>
                <Input value={userProfile.email} readOnly className="mt-1" />
              </div>
              <div>
                <Label className="text-sm text-slate-600">Phone Number</Label>
                <Input value={userProfile.phone} readOnly className="mt-1" />
              </div>
              <div>
                <Label className="text-sm text-slate-600">Member Since</Label>
                <Input value={userProfile.memberSince} readOnly className="mt-1" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Wallet Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Wallet & API</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm text-slate-600">Wallet Address</Label>
              <div className="flex items-center space-x-2 mt-1">
                <Input 
                  value={`${userProfile.walletAddress.slice(0, 10)}...${userProfile.walletAddress.slice(-8)}`} 
                  readOnly 
                  className="flex-1" 
                />
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(userProfile.walletAddress)}
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div>
              <Label className="text-sm text-slate-600">API Key</Label>
              <div className="flex items-center space-x-2 mt-1">
                <Input 
                  type={showApiKey ? "text" : "password"}
                  value={showApiKey ? userProfile.apiKey : "••••••••••••••••"}
                  readOnly 
                  className="flex-1" 
                />
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(userProfile.apiKey)}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Security Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Security & Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-slate-600">Get notified about transactions</p>
              </div>
              <Switch 
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Biometric Authentication</p>
                <p className="text-sm text-slate-600">Use fingerprint or face ID</p>
              </div>
              <Switch 
                checked={biometricEnabled}
                onCheckedChange={setBiometricEnabled}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Menu Items */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  onClick={item.action}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                  {item.badge && (
                    <Badge variant="secondary">{item.badge}</Badge>
                  )}
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Logout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Button 
          variant="outline" 
          className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </motion.div>
    </div>
  );
}