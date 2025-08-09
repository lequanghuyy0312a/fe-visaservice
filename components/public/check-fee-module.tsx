"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { X } from 'lucide-react';

const nationalities = [
  { value: 'us', label: 'United States', fee: 25, eligible: true },
  { value: 'uk', label: 'United Kingdom', fee: 25, eligible: true },
  { value: 'ca', label: 'Canada', fee: 25, eligible: true },
  { value: 'au', label: 'Australia', fee: 25, eligible: true },
  { value: 'de', label: 'Germany', fee: 25, eligible: true },
  { value: 'fr', label: 'France', fee: 25, eligible: true },
  { value: 'jp', label: 'Japan', fee: 25, eligible: true },
  { value: 'kr', label: 'South Korea', fee: 25, eligible: true },
  { value: 'cn', label: 'China', fee: 0, eligible: false },
  { value: 'in', label: 'India', fee: 25, eligible: true }
];

export default function CheckFeeModule() {
  const [selectedNationality, setSelectedNationality] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleCheckFee = () => {
    if (selectedNationality) {
      setShowResult(true);
    }
  };

  const handleCloseResult = () => {
    setShowResult(false);
  };

  const selectedCountry = nationalities.find(n => n.value === selectedNationality);

  return (
    <div className="space-y-4">
      <Card className="shadow-lg border-0 bg-gradient-to-r from-red-50 to-red-100 dark:from-gray-400 dark:to-gray-500 border-red-200">
        <CardContent className="p-4">
          <h3 className="text-lg font-bold text-red-800 dark:text-gray-100 mb-4 text-center">
            Check your visa requirement & full Vietnam visa fees
          </h3>
          
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <Select value={selectedNationality} onValueChange={setSelectedNationality}>
                <SelectTrigger className="h-10 bg-gray-100 dark:bg-white border border-red-200 focus:border-red-400">

                  <span className="text-gray-900 dark:text-gray-800">
                    <SelectValue placeholder="Select your nationality" />
                  </span>
                </SelectTrigger>
                <SelectContent>
                  {nationalities.map((nationality) => (
                    <SelectItem key={nationality.value} value={nationality.value}>
                      {nationality.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            
            <Button 
              onClick={handleCheckFee}
              disabled={!selectedNationality}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-2 h-10 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              CHECK NATIONALITY
            </Button>
          </div>
        </CardContent>
      </Card>

      {showResult && selectedCountry && (
        <Card className="shadow-lg border-0 bg-gradient-to-r from-green-50 to-green-100 border-green-200 relative">
          <button
            onClick={handleCloseResult}
            className="absolute top-3 right-3 p-1 rounded-full hover:bg-green-200 transition-colors duration-200 z-10"
            aria-label="Close notification"
          >
            <X className="h-4 w-4 text-green-700 hover:text-green-900" />
          </button>
          
          <CardContent className="p-4 pr-10">
            {selectedCountry.eligible ? (
              <div>
                <h4 className="text-lg font-bold text-green-800 mb-2">
                  Great! {selectedCountry.label} citizens are eligible for Vietnam E-Visa
                </h4>
                <div className="space-y-2">
                  <p className="text-green-700">
                    <span className="font-semibold">Government Fee:</span> ${selectedCountry.fee} USD
                  </p>
                  <p className="text-green-700">
                    <span className="font-semibold">Service Fee:</span> $25 USD
                  </p>
                  <p className="text-green-700">
                    <span className="font-semibold">Total Fee:</span> ${selectedCountry.fee + 25} USD
                  </p>
                  <p className="text-sm text-green-600 mt-3">
                    Processing time: 3-5 business days | Valid for: 90 days single entry
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <h4 className="text-lg font-bold text-red-800 mb-2">
                  Sorry, {selectedCountry.label} citizens are not eligible for Vietnam E-Visa
                </h4>
                <p className="text-red-700">
                  Please contact the nearest Vietnamese embassy or consulate for visa application.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
