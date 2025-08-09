"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, StampIcon as Passport, Plane, Clock } from 'lucide-react';
import { TravelerData } from './types';
import { NATIONALITIES } from './constants';

interface TravelerInformationTabProps {
  travelers: TravelerData[];
  onUpdateTravelerData: (travelerId: number, field: keyof TravelerData, value: string) => void;
}

export default function TravelerInformationTab({
  travelers,
  onUpdateTravelerData
}: TravelerInformationTabProps) {
  const renderTravelerForm = (traveler: TravelerData, index: number) => (
    <Card key={traveler.id} className="mb-6 shadow-lg border-0 dark:bg-gray-800 dark:border-gray-700">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-b dark:border-gray-700 py-3">
        <CardTitle className="text-lg flex items-center text-gray-900 dark:text-white">
          <User className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
          TRAVELER #{traveler.id}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor={`firstName-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              First Name *
            </Label>
            <Input
              id={`firstName-${traveler.id}`}
              value={traveler.firstName}
              onChange={(e) => onUpdateTravelerData(traveler.id, 'firstName', e.target.value)}
              placeholder="Enter first name"
              className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          <div>
            <Label htmlFor={`lastName-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              Last Name *
            </Label>
            <Input
              id={`lastName-${traveler.id}`}
              value={traveler.lastName}
              onChange={(e) => onUpdateTravelerData(traveler.id, 'lastName', e.target.value)}
              placeholder="Enter last name"
              className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          <div>
            <Label htmlFor={`email-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              Email Address *
            </Label>
            <Input
              id={`email-${traveler.id}`}
              type="email"
              value={traveler.email}
              onChange={(e) => onUpdateTravelerData(traveler.id, 'email', e.target.value)}
              placeholder="Enter email address"
              className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          <div>
            <Label htmlFor={`phone-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              Phone Number *
            </Label>
            <Input
              id={`phone-${traveler.id}`}
              value={traveler.phone}
              onChange={(e) => onUpdateTravelerData(traveler.id, 'phone', e.target.value)}
              placeholder="Enter phone number"
              className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          <div>
            <Label htmlFor={`nationality-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              Nationality *
            </Label>
            <Select
              value={traveler.nationality}
              onValueChange={(value) => onUpdateTravelerData(traveler.id, 'nationality', value)}
            >
              <SelectTrigger className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue placeholder="Select nationality" />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-800 dark:border-gray-600">
                {NATIONALITIES.map((nationality) => (
                  <SelectItem key={nationality.value} value={nationality.value} className="dark:text-white dark:focus:bg-gray-700">
                    {nationality.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor={`passportNumber-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              <Passport className="h-3 w-3 inline mr-1" />
              Passport Number *
            </Label>
            <Input
              id={`passportNumber-${traveler.id}`}
              value={traveler.passportNumber}
              onChange={(e) => onUpdateTravelerData(traveler.id, 'passportNumber', e.target.value)}
              placeholder="Enter passport number"
              className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          <div>
            <Label htmlFor={`flightNumber-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              <Plane className="h-3 w-3 inline mr-1" />
              Flight Number *
            </Label>
            <Input
              id={`flightNumber-${traveler.id}`}
              value={traveler.flightNumber}
              onChange={(e) => onUpdateTravelerData(traveler.id, 'flightNumber', e.target.value)}
              placeholder="Enter flight number"
              className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          <div>
            <Label htmlFor={`departureTime-${traveler.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
              <Clock className="h-3 w-3 inline mr-1" />
              Departure Time *
            </Label>
            <Input
              id={`departureTime-${traveler.id}`}
              type="datetime-local"
              value={traveler.departureTime}
              onChange={(e) => onUpdateTravelerData(traveler.id, 'departureTime', e.target.value)}
              className="h-9 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Traveler Information</h2>
        <p className="text-gray-600 dark:text-gray-400">Please fill in the information for each traveler</p>
      </div>
      
      {travelers.map((traveler, index) => renderTravelerForm(traveler, index))}
    </div>
  );
}
