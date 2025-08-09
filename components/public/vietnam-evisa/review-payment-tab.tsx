"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle } from 'lucide-react';

interface ReviewPaymentTabProps {
  onPrevious: () => void;
  onSubmit: () => void;
}

export default function ReviewPaymentTab({ onPrevious, onSubmit }: ReviewPaymentTabProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Review & Payment</h2>
        <p className="text-gray-600 dark:text-gray-400">Please review your application before submitting</p>
      </div>
      
      <Card className="shadow-lg border-0">
        <CardContent className="p-6">
          <div className="text-center py-8">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Payment Integration</h3>
            <p className="text-gray-600 dark:text-gray-400">Payment processing system will be implemented here</p>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-between pt-6">
        <Button 
          onClick={onPrevious}
          variant="outline"
          className="px-6 py-3 font-semibold rounded-lg border-2"
        >
          ← PREVIOUS STEP
        </Button>
        <Button 
          onClick={onSubmit}
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          SUBMIT
          <CheckCircle className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
