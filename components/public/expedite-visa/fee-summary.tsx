"use client";

import { Card, CardContent } from '@/components/ui/card';
import { processingOptions, entryPorts } from './constants';
import { ProcessingOption } from './types';

interface FeeSummaryProps {
  numberOfVisas: number;
  entryPort: string;
  processingTime: string;
}

export default function FeeSummary({ numberOfVisas, entryPort, processingTime }: FeeSummaryProps) {
  const selectedProcessing = processingOptions.find(p => p.value === processingTime);
  const serviceFee = selectedProcessing ? selectedProcessing.price * numberOfVisas : 0;
  const totalFee = serviceFee;

  const getGuaranteedDeliveryTime = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const isWorkingDay = now.getDay() >= 1 && now.getDay() <= 5; // Monday to Friday
    
    if (!selectedProcessing || !isWorkingDay || currentHour < 9 || currentHour > 17) {
      return "Next working day";
    }

    const deliveryDate = new Date(now);
    
    switch (selectedProcessing.value) {
      case 'urgent-1-hour':
        deliveryDate.setHours(now.getHours() + 1);
        break;
      case 'urgent-2-hours':
        deliveryDate.setHours(now.getHours() + 2);
        break;
      case 'urgent-4-hours':
        deliveryDate.setHours(now.getHours() + 4);
        break;
      case 'urgent-1-day':
        deliveryDate.setDate(now.getDate() + 1);
        break;
      case 'urgent-2-days':
        deliveryDate.setDate(now.getDate() + 2);
        break;
      case 'urgent-3-days':
        deliveryDate.setDate(now.getDate() + 3);
        break;
      default:
        return "Next working day";
    }

    return deliveryDate.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="shadow-lg border-0 sticky top-20 bg-white dark:bg-gray-800">
      <CardContent className="p-4 space-y-4">
        <div className="text-center">
          <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2">Application Summary</h3>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Number of Visa:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">{numberOfVisas} Applicants</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Entry Port:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {entryPorts.find(p => p.value === entryPort)?.label.split(' ')[0] || 'Noi Bai'} Airport (Hanoi)
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Processing Time:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {selectedProcessing?.deliveryTime || 'Urgent 2 working days'}
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-3 rounded-lg border border-orange-200 dark:border-orange-700">
          <h4 className="font-bold text-orange-800 dark:text-orange-200 text-sm mb-1">Guaranteed Delivery Time:</h4>
          <p className="text-sm font-bold text-orange-700 dark:text-orange-300">
            18:00 - Tuesday, June 24, 2025 (2 days 12 hours from now)
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Service fee Urgent:</span>
            <span className="font-semibold text-red-600 dark:text-red-400">40 USD</span>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 italic">
            (2 working days)
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 italic">
            This fee is per applicant
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Processing time:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">Urgent (2 working days)</span>
          </div>
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">
            40 USD x {numberOfVisas} Applicants = {serviceFee} USD
          </div>
        </div>

        <div className="border-t dark:border-gray-700 pt-3">
          <div className="flex justify-between items-center p-3 bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg border border-red-200 dark:border-red-700">
            <span className="font-bold text-gray-900 dark:text-gray-100">TOTAL FEE:</span>
            <span className="text-xl font-bold text-red-600 dark:text-red-400">{totalFee} USD</span>
          </div>
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          <p className="mb-2">Expedited service fee ONLY. Government evisa fee is NOT included, no need to pay any extra fee at the airport.</p>
          <div className="flex justify-center space-x-2 mt-2">
            <img src="/paypal-logo.png" alt="PayPal" className="h-6" />
            <img src="/visa-card-logo.png" alt="Visa" className="h-6" />
            <img src="/mastercard-logo.png" alt="Mastercard" className="h-6" />
            <img src="/american-express-logo.png" alt="American Express" className="h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
