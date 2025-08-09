"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Users, DollarSign, Clock } from 'lucide-react';
import { SERVICE_OPTIONS } from './constants';

interface FeeSummaryProps {
  numberOfTravelers: number;
  serviceType: string;
}

export default function FeeSummary({ numberOfTravelers, serviceType }: FeeSummaryProps) {
  const selectedService = SERVICE_OPTIONS.find(s => s.value === serviceType);
  const serviceFee = selectedService ? selectedService.price : 0;
  const totalFee = serviceFee * numberOfTravelers;

  return (
    <Card className="shadow-lg border-0 sticky top-20 dark:bg-gray-800 dark:border-gray-700">
      <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 py-3 border-b dark:border-gray-700">
        <CardTitle className="flex items-center text-lg text-gray-900 dark:text-white">
          <CreditCard className="h-4 w-4 mr-2 text-green-600 dark:text-green-400" />
          Booking Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium text-sm text-gray-700 dark:text-gray-300 flex items-center">
              <Users className="h-3 w-3 mr-1" />
              Number of travelers:
            </span>
            <span className="font-bold text-gray-900 dark:text-white">{numberOfTravelers}</span>
          </div>
          
          <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium text-sm text-gray-700 dark:text-gray-300 flex items-center">
              <DollarSign className="h-3 w-3 mr-1" />
              Service fee:
            </span>
            <span className="font-bold text-green-600 dark:text-green-400">
              ${serviceFee} USD per person
            </span>
          </div>

          {selectedService && (
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                {selectedService.label}
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                {selectedService.description}
              </div>
            </div>
          )}
          
          <div className="border-t dark:border-gray-600 pt-2">
            <div className="flex justify-between items-center p-3 bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg border border-red-200 dark:border-red-700">
              <span className="font-bold text-gray-900 dark:text-white flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                TOTAL FEE:
              </span>
              <span className="text-xl font-bold text-red-600 dark:text-red-400">${totalFee} USD</span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-700">
            <div className="text-xs text-yellow-800 dark:text-yellow-300 font-medium mb-1">
              💡 Service Benefits:
            </div>
            <ul className="text-xs text-yellow-700 dark:text-yellow-400 space-y-1">
              <li>• Skip regular departure queues</li>
              <li>• Dedicated check-in assistance</li>
              <li>• Priority security screening</li>
              <li>• Comfortable waiting area</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
