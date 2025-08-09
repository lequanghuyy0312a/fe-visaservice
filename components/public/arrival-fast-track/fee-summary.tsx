"use client";

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { serviceTypes } from './constants';
import { BookingData } from './types';

interface FeeSummaryProps {
  bookingData: BookingData;
}

export default function FeeSummary({ bookingData }: FeeSummaryProps) {
  const selectedService = serviceTypes.find(s => s.value === bookingData.serviceType);
  const urgentFee = bookingData.priority === 'urgent' ? 20 : 0;
  const totalFee = selectedService ? (selectedService.price + urgentFee) * bookingData.travelers : 0;

  return (
    <Card className="shadow-lg border-0 sticky top-20 dark:bg-gray-800 dark:border-gray-700">
      <CardHeader className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
        <CardTitle className="text-lg dark:text-white">SUMMARY</CardTitle>
        <p className="text-sm text-red-700 dark:text-red-300">Airport Fast-Track</p>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center space-x-2">
          <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
          <span className="text-sm dark:text-gray-300">Arrival Fast-Track</span>
          <div className="ml-auto text-right">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {selectedService?.label || 'Standard Fast-Track'}
            </div>
            <div className="text-sm font-semibold dark:text-white">
              {bookingData.travelers} × ${selectedService?.price || 45}.00 USD = ${(selectedService?.price || 45) * bookingData.travelers}.00 USD
            </div>
          </div>
        </div>

        {urgentFee > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="dark:text-gray-300">Urgent Priority</span>
            <span className="font-semibold dark:text-white">${urgentFee * bookingData.travelers}.00 USD</span>
          </div>
        )}

        <div className="border-t pt-3 dark:border-gray-600">
          <div className="flex items-center justify-between font-bold">
            <span className="dark:text-white">TOTAL FEE</span>
            <span className="text-lg text-red-600 dark:text-red-400">${totalFee.toFixed(2)} USD</span>
          </div>
        </div>

        <Button className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 text-white font-semibold">
          PROCEED TO PAYMENT
        </Button>

        <div className="text-center">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">We accept online payment with</p>
          <div className="flex justify-center space-x-2">
            <img src="/mastercard-logo.png" alt="Mastercard" className="h-6" />
            <img src="/visa-card-logo.png" alt="Visa" className="h-6" />
            <img src="/american-express-logo.png" alt="American Express" className="h-6" />
            <img src="/paypal-logo.png" alt="PayPal" className="h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
