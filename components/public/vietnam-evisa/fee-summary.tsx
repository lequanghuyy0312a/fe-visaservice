"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';
import { visaTypes } from './constants';

interface FeeSummaryProps {
  numberOfPersons: number;
  visaType: string;
}

export default function FeeSummary({ numberOfPersons, visaType }: FeeSummaryProps) {
  const selectedVisaType = visaTypes.find(v => v.value === visaType);
  const totalFee = selectedVisaType ? (selectedVisaType.price + 25) * numberOfPersons : 0;

  return (
    <Card className="shadow-lg border-0 sticky top-20">
      <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 py-3">
        <CardTitle className="flex items-center text-lg">
          <DollarSign className="h-4 w-4 mr-2 text-green-600 dark:text-green-400" />
          Fee Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium text-sm">Number of persons:</span>
            <span className="font-bold">{numberOfPersons}</span>
          </div>
          
          <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium text-sm">Government fee:</span>
            <span className="font-bold text-green-600 dark:text-green-400">
              ${selectedVisaType ? selectedVisaType.price * numberOfPersons : 0} USD
            </span>
          </div>
          
          <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium text-sm">Service fee:</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">${25 * numberOfPersons} USD</span>
          </div>
          
          <div className="border-t pt-2">
            <div className="flex justify-between items-center p-3 bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg border border-red-200 dark:border-red-700">
              <span className="font-bold">TOTAL FEE:</span>
              <span className="text-xl font-bold text-red-600 dark:text-red-400">${totalFee} USD</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
