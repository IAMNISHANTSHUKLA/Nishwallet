'use client';

import React from "react"

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EKYCFormProps {
  onSubmit?: (data: any) => Promise<void>;
  onSuccess?: () => void;
}

export function EKYCForm({ onSubmit, onSuccess }: EKYCFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    panNumber: '',
    aadhaarNumber: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (onSubmit) {
        await onSubmit(formData);
      }
      onSuccess?.();
    } catch (error) {
      console.error('[v0] KYC submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          {[1, 2, 3].map((stepNum) => (
            <motion.div
              key={stepNum}
              className={cn(
                'flex items-center justify-center w-12 h-12 rounded-full font-bold text-sm transition-all',
                step >= stepNum
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {stepNum}
            </motion.div>
          ))}
        </div>
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className={cn(
                'flex-1 h-1 rounded-full transition-colors',
                step >= i ? 'bg-primary' : 'bg-muted'
              )}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Personal Info */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-secondary">Personal Information</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">First Name</label>
                <Input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter first name"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">Last Name</label>
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter last name"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Email</label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Phone Number</label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Date of Birth</label>
              <Input
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                required
              />
            </div>
          </motion.div>
        )}

        {/* Step 2: Government ID */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-secondary">Government Identification</h3>

            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                We securely store your PAN and Aadhaar numbers. Your data is encrypted and protected.
              </p>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">PAN Number</label>
              <Input
                name="panNumber"
                value={formData.panNumber}
                onChange={handleInputChange}
                placeholder="XXXXXXXXXX"
                maxLength={10}
                required
              />
              <p className="text-xs text-muted-foreground mt-1">10 alphanumeric characters</p>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Aadhaar Number</label>
              <Input
                name="aadhaarNumber"
                value={formData.aadhaarNumber}
                onChange={handleInputChange}
                placeholder="XXXX XXXX XXXX"
                maxLength={12}
                required
              />
              <p className="text-xs text-muted-foreground mt-1">12 digit number (last 4 digits visible)</p>
            </div>
          </motion.div>
        )}

        {/* Step 3: Address */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-secondary">Address Information</h3>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Street Address</label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter your address"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">City</label>
                <Input
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="City"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">State</label>
                <Input
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="State"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">PIN Code</label>
              <Input
                name="zipCode"
                value={formData.zipCode}
                onChange={handleInputChange}
                placeholder="XXXXXX"
                maxLength={6}
                required
              />
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mt-6"
            >
              <div className="flex gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-900 dark:text-green-100">Ready to verify</p>
                  <p className="text-sm text-green-800 dark:text-green-200">Your information will be verified within 24 hours</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1 || loading}
            className="flex-1"
          >
            Previous
          </Button>
          {step < 3 ? (
            <Button
              type="button"
              className="flex-1 bg-primary hover:bg-yellow-500 text-secondary font-bold"
              onClick={() => setStep(step + 1)}
            >
              Next
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary hover:bg-yellow-500 text-secondary font-bold"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit for Verification'
              )}
            </Button>
          )}
        </div>
      </form>
    </motion.div>
  );
}
