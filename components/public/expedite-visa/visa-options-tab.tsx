"use client";

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent } from '@/components/ui/card';
import { processingOptions, entryPorts } from './constants';
import CheckFeeModule from '../check-fee-module';

interface VisaOptionsTabProps {
  numberOfVisas: number;
  entryPort: string;
  processingTime: string;
  onNumberOfVisasChange: (value: string) => void;
  onEntryPortChange: (value: string) => void;
  onProcessingTimeChange: (value: string) => void;
  onNextTab: () => void;
}

export default function VisaOptionsTab({
  numberOfVisas,
  entryPort,
  processingTime,
  onNumberOfVisasChange,
  onEntryPortChange,
  onProcessingTimeChange,
  onNextTab
}: VisaOptionsTabProps) {
  const selectedProcessing = processingOptions.find(p => p.value === processingTime);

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
    <div className="space-y-2 md:space-y-6">
      <CheckFeeModule />
      
      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardContent className="p-2 md:p-6 space-y-2 md:space-y-6">
          <div className="grid md:grid-cols-2 gap-2 md:gap-4">
            <div>
              <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Number of Applicants:
              </Label>
              <Select value={numberOfVisas.toString()} onValueChange={onNumberOfVisasChange}>
                <SelectTrigger className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                  {Array.from({ length: 10 }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()} className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">
                      {i + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Intended Entry Port:
              </Label>
              <Select value={entryPort} onValueChange={onEntryPortChange}>
                <SelectTrigger className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                  {entryPorts.map((port) => (
                    <SelectItem key={port.value} value={port.value} className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">
                      {port.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2 md:mb-4 block">
              Processing Time:
            </Label>
            <RadioGroup value={processingTime} onValueChange={onProcessingTimeChange} className="space-y-1 md:space-y-3">
              {processingOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-3 p-1 md:p-3 border dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <RadioGroupItem value={option.value} id={option.value} className="border-gray-400 dark:border-gray-500 text-blue-600 dark:text-blue-400" />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{option.label}</span>
                      <span className="text-sm font-bold text-red-600 dark:text-red-400">${option.price} USD</span>
                    </div>
                  </Label>
                  {option.recommended && (
                    <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 px-2 py-1 rounded-full font-medium">
                      Recommended
                    </span>
                  )}
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-4 rounded-lg border border-orange-200 dark:border-orange-700">
            <h4 className="font-bold text-orange-800 dark:text-orange-200 mb-2">Guaranteed Delivery Time:</h4>
            <p className="text-lg font-bold text-orange-700 dark:text-orange-300">
              {selectedProcessing && `15:30 - ${getGuaranteedDeliveryTime()}`}
            </p>
          </div>

          <div className="text-center">
            <Button 
              onClick={onNextTab}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              NEXT STEP
            </Button>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Current time in Vietnam: 21:40 - May 31, 2025</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
