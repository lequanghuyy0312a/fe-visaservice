"use client";

import { Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookingData, TravelerData } from './types';

interface TravelerInformationTabProps {
  bookingData: BookingData;
  updateTravelerData: (travelerId: number, field: keyof TravelerData, value: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function TravelerInformationTab({ 
  bookingData, 
  updateTravelerData, 
  onNext, 
  onBack 
}: TravelerInformationTabProps) {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0 dark:bg-gray-800 dark:border-gray-700">
        <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
          <CardTitle className="flex items-center dark:text-white">
            <User className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
            Travelers' Information
          </CardTitle>
          <div className="flex items-center space-x-4 text-sm text-green-700 dark:text-green-300">
            <div className="flex items-center space-x-1">
              <span className="text-2xl">✈️</span>
              <span>Flight number: {bookingData.flightNumber}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>Date: {bookingData.date}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="mb-4">
            <Button
              variant="outline"
              size="sm"
              className="mb-4 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
            >
              SELECT FILE
            </Button>
            <p className="text-xs text-gray-500 dark:text-gray-400">Flight Ticket (Photo or File PDF)</p>
          </div>

          {bookingData.travelersData.map((traveler, index) => (
            <div key={traveler.id} className="mb-8 p-6 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
              <h4 className="font-bold text-gray-800 dark:text-white mb-4">Traveler #{traveler.id}</h4>
              
              <div className="mb-4">
                <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Full name *
                </Label>
                <Input
                  value={traveler.fullName}
                  onChange={(e) => updateTravelerData(traveler.id, 'fullName', e.target.value)}
                  placeholder="Full name"
                  className="h-9 dark:bg-gray-600 dark:border-gray-500 dark:text-white dark:placeholder-gray-400"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                    Passport (JPG, PNG, PDF)
                  </Label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center bg-white dark:bg-gray-600">
                    <div className="w-16 h-20 bg-blue-100 dark:bg-blue-900/30 rounded mx-auto mb-3 flex items-center justify-center">
                      <User className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <Button variant="outline" size="sm" className="mb-2 dark:border-gray-500 dark:text-white dark:hover:bg-gray-700">
                      SELECT FILE
                    </Button>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Passport data page image</p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                    Visa (E-Visa, Visa exemption, Temporary residence card)
                  </Label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center bg-white dark:bg-gray-600">
                    <div className="w-16 h-20 bg-orange-100 dark:bg-orange-900/30 rounded mx-auto mb-3 flex items-center justify-center">
                      <span className="text-orange-600 dark:text-orange-400 font-bold">🇻🇳</span>
                    </div>
                    <Button variant="outline" size="sm" className="mb-2 dark:border-gray-500 dark:text-white dark:hover:bg-gray-700">
                      SELECT FILE
                    </Button>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Visa (Photo or File PDF)</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between pt-4">
            <Button 
              variant="outline"
              onClick={onBack}
              className="dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
            >
              ← Back step
            </Button>
            <Button 
              onClick={onNext}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800"
            >
              Next step →
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
