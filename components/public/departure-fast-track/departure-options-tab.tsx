"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plane, MapPin, Phone, Mail } from 'lucide-react';
import { SERVICE_OPTIONS, AIRPORTS } from './constants';

interface DepartureOptionsTabProps {
  numberOfTravelers: number;
  serviceType: string;
  contactEmail: string;
  contactPhone: string;
  selectedAirport: string;
  specialRequests: string;
  onNumberOfTravelersChange: (value: string) => void;
  onServiceTypeChange: (value: string) => void;
  onContactEmailChange: (value: string) => void;
  onContactPhoneChange: (value: string) => void;
  onAirportChange: (value: string) => void;
  onSpecialRequestsChange: (value: string) => void;
}

export default function DepartureOptionsTab({
  numberOfTravelers,
  serviceType,
  contactEmail,
  contactPhone,
  selectedAirport,
  specialRequests,
  onNumberOfTravelersChange,
  onServiceTypeChange,
  onContactEmailChange,
  onContactPhoneChange,
  onAirportChange,
  onSpecialRequestsChange
}: DepartureOptionsTabProps) {
  return (
    <div className="space-y-4">
      <Card className="shadow-lg border-0 dark:bg-gray-800 dark:border-gray-700">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 py-3 border-b dark:border-gray-700">
          <CardTitle className="flex items-center text-lg text-gray-900 dark:text-white">
            <Plane className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
            Departure Service Options
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="numberOfTravelers" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Number of travelers *
              </Label>
              <Select value={numberOfTravelers.toString()} onValueChange={onNumberOfTravelersChange}>
                <SelectTrigger className="w-full h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="dark:bg-gray-800 dark:border-gray-600">
                  {Array.from({ length: 10 }, (_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()} className="dark:text-white dark:focus:bg-gray-700">
                      {i + 1} traveler{i > 0 ? 's' : ''}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Departure airport *
              </Label>
              <Select value={selectedAirport} onValueChange={onAirportChange}>
                <SelectTrigger className="w-full h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                  <SelectValue placeholder="Select departure airport" />
                </SelectTrigger>
                <SelectContent className="dark:bg-gray-800 dark:border-gray-600">
                  {AIRPORTS.map((airport) => (
                    <SelectItem key={airport.value} value={airport.value} className="dark:text-white dark:focus:bg-gray-700">
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-2 text-gray-500 dark:text-gray-400" />
                        {airport.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
              Service type *
            </Label>
            <Select value={serviceType} onValueChange={onServiceTypeChange}>
              <SelectTrigger className="w-full h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-800 dark:border-gray-600">
                {SERVICE_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="dark:text-white dark:focus:bg-gray-700">
                    <div className="flex flex-col py-1">
                      <span className="text-sm font-medium">{option.label}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">${option.price} USD per person</span>
                      <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">{option.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 dark:bg-gray-800 dark:border-gray-700">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 py-3 border-b dark:border-gray-700">
          <CardTitle className="flex items-center text-lg text-gray-900 dark:text-white">
            <Phone className="h-4 w-4 mr-2 text-purple-600 dark:text-purple-400" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contactEmail" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                <Mail className="h-3 w-3 inline mr-1" />
                Contact Email *
              </Label>
              <Input
                id="contactEmail"
                type="email"
                value={contactEmail}
                onChange={(e) => onContactEmailChange(e.target.value)}
                placeholder="Enter contact email"
                className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              />
            </div>
            <div>
              <Label htmlFor="contactPhone" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                <Phone className="h-3 w-3 inline mr-1" />
                Contact Phone *
              </Label>
              <Input
                id="contactPhone"
                value={contactPhone}
                onChange={(e) => onContactPhoneChange(e.target.value)}
                placeholder="Enter contact phone number"
                className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="specialRequests" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
              Special Requests (Optional)
            </Label>
            <Textarea
              id="specialRequests"
              value={specialRequests}
              onChange={(e) => onSpecialRequestsChange(e.target.value)}
              placeholder="Any special requirements or requests..."
              className="min-h-[80px] dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
