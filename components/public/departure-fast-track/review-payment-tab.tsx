"use client";

import { CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

interface ReviewPaymentTabProps {
  acceptTerms: boolean;
  setAcceptTerms: (accept: boolean) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export default function ReviewPaymentTab({ 
  acceptTerms, 
  setAcceptTerms, 
  onSubmit, 
  onBack 
}: ReviewPaymentTabProps) {
  return (
    <Card className="shadow-lg border-0 dark:bg-gray-800 dark:border-gray-700">
      <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
        <CardTitle className="flex items-center dark:text-white">
          <CreditCard className="h-5 w-5 mr-2 text-purple-600 dark:text-purple-400" />
          Review & Payment
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-2">PAYMENT</h4>
          <div className="flex items-center space-x-2 mb-3">
            <input 
              type="radio" 
              id="bank" 
              name="payment" 
              defaultChecked 
              className="text-blue-600 dark:text-blue-400" 
            />
            <label htmlFor="bank" className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Direct bank transfer
            </label>
          </div>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Safe money transfer using your bank account. Visa, Master, Discover, Paypal, Wise (TransferWise), etc.
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <div className="flex items-start space-x-2">
            <Checkbox 
              id="terms"
              checked={acceptTerms}
              onCheckedChange={setAcceptTerms}
              className="mt-1 dark:border-gray-500"
            />
            <label htmlFor="terms" className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              By clicking Proceed to Payment and making a visa application I acknowledge that I have read and agree to be bound by{' '}
              <a href="/terms" className="text-blue-600 dark:text-blue-400 underline">
                Vietnam Immigration - Passport & Visa Service's Terms and Conditions
              </a>{' '}
              and{' '}
              <a href="/privacy" className="text-blue-600 dark:text-blue-400 underline">
                Privacy Statement
              </a>
            </label>
          </div>
        </div>

        <div className="flex justify-between pt-4">
          <Button 
            variant="outline"
            onClick={onBack}
            className="dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
          >
            ← Back
          </Button>
          <Button 
            onClick={onSubmit}
            className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800"
            disabled={!acceptTerms}
          >
            PROCEED TO PAYMENT
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
