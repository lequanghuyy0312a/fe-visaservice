"use client";

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { CreditCard } from 'lucide-react';

interface ReviewPaymentTabProps {
  acceptTerms: boolean;
  onAcceptTermsChange: (checked: boolean) => void;
  onPrevTab: () => void;
}

export default function ReviewPaymentTab({
  acceptTerms,
  onAcceptTermsChange,
  onPrevTab
}: ReviewPaymentTabProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Review & Payment</h2>
        <p className="text-gray-600 dark:text-gray-400">Please review your application and proceed with payment</p>
      </div>

      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 py-3">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Payment Method</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CreditCard className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Bank Transfer</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Please select one of below payment method to proceed the visa application
            </p>
            <div className="flex justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-6 py-2">
                Bank Transfer
              </Button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            <p className="mb-2">
              By clicking NEXT to proceed payment button and making a visa application, I acknowledge that I have read and agree to be bound by Vietnam E-Visa's Terms and Conditions and Privacy Statement.
            </p>
            <p className="mb-2">
              Vietnam E-Visa is operated by Onetrip Travels Pte. Ltd. The company is registered under the management of Singapore Global Company Limited. It operates under the management of Greek Global Company Limited.
            </p>
            <p className="mb-2">
              Please read these terms and conditions carefully before using this website. If you object to any of the terms and conditions set out in this agreement you should not use any of the products or services on the website and leave immediately.
            </p>
            <p>
              You agree that you shall not use the Service for any illegal purposes, and will respect all applicable laws and regulations.
            </p>
          </div>

          <div className="mt-4 flex items-center space-x-2">
            <Checkbox 
              id="acceptTerms" 
              checked={acceptTerms}
              onCheckedChange={(checked) => onAcceptTermsChange(checked as boolean)}
              className="border-gray-400 dark:border-gray-500 data-[state=checked]:bg-blue-600 dark:data-[state=checked]:bg-blue-500"
            />
            <Label htmlFor="acceptTerms" className="text-sm text-gray-700 dark:text-gray-300">
              I accept the terms and conditions
            </Label>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button 
          onClick={onPrevTab}
          variant="outline"
          className="px-6 py-3 font-semibold rounded-lg border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          ← BACK
        </Button>
        <Button 
          disabled={!acceptTerms}
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 dark:from-red-500 dark:to-red-600 dark:hover:from-red-600 dark:hover:to-red-700 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          SKIP PAYMENT
        </Button>
      </div>
    </div>
  );
}
