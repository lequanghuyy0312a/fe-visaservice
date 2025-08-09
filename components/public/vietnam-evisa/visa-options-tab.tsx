"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { User, CheckCircle } from 'lucide-react';
import { visaTypes, purposes, airports } from './constants';
import FeeSummary from './fee-summary';
import CheckFeeModule from '../check-fee-module';

interface VisaOptionsTabProps {
  numberOfPersons: number;
  visaType: string;
  purposeOfEntry: string;
  entryDate: string;
  exitDate: string;
  arrivalPort: string;
  exitCheckpoint: string;
  onNumberOfPersonsChange: (value: string) => void;
  onVisaTypeChange: (value: string) => void;
  onPurposeOfEntryChange: (value: string) => void;
  onEntryDateChange: (value: string) => void;
  onExitDateChange: (value: string) => void;
  onArrivalPortChange: (value: string) => void;
  onExitCheckpointChange: (value: string) => void;
  onContinue: () => void;
}

export default function VisaOptionsTab({
  numberOfPersons,
  visaType,
  purposeOfEntry,
  entryDate,
  exitDate,
  arrivalPort,
  exitCheckpoint,
  onNumberOfPersonsChange,
  onVisaTypeChange,
  onPurposeOfEntryChange,
  onEntryDateChange,
  onExitDateChange,
  onArrivalPortChange,
  onExitCheckpointChange,
  onContinue
}: VisaOptionsTabProps) {
  return (
    <div className="space-y-6">
      <CheckFeeModule />
      
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Form */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 py-3">
              <CardTitle className="flex items-center text-lg">
                <User className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
                Application Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div>
                <Label htmlFor="numberOfPersons" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Number of persons *
                </Label>
                <Select value={numberOfPersons.toString()} onValueChange={onNumberOfPersonsChange}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }, (_, i) => (
                      <SelectItem key={i + 1} value={(i + 1).toString()}>
                        {i + 1} person{i > 0 ? 's' : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Type of visa *
                </Label>
                <Select value={visaType} onValueChange={onVisaTypeChange}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue placeholder="Select visa type" />
                  </SelectTrigger>
                  <SelectContent>
                    {visaTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex flex-col">
                          <span className="text-sm">{type.label}</span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">${type.price} USD</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Purpose of entry *
                </Label>
                <Select value={purposeOfEntry} onValueChange={onPurposeOfEntryChange}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue placeholder="Select purpose" />
                  </SelectTrigger>
                  <SelectContent>
                    {purposes.map((purpose) => (
                      <SelectItem key={purpose.value} value={purpose.value}>
                        {purpose.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="entryDate" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                    Entry date *
                  </Label>
                  <Input
                    id="entryDate"
                    type="date"
                    value={entryDate}
                    onChange={(e) => onEntryDateChange(e.target.value)}
                    className="h-9"
                  />
                </div>
                <div>
                  <Label htmlFor="exitDate" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                    Exit date *
                  </Label>
                  <Input
                    id="exitDate"
                    type="date"
                    value={exitDate}
                    onChange={(e) => onExitDateChange(e.target.value)}
                    className="h-9"
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Arrival port *
                </Label>
                <Select value={arrivalPort} onValueChange={onArrivalPortChange}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue placeholder="Select arrival port" />
                  </SelectTrigger>
                  <SelectContent>
                    {airports.map((airport) => (
                      <SelectItem key={airport.value} value={airport.value}>
                        {airport.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                  Exit through checkpoint *
                </Label>
                <Select value={exitCheckpoint} onValueChange={onExitCheckpointChange}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue placeholder="Select exit checkpoint" />
                  </SelectTrigger>
                  <SelectContent>
                    {airports.map((airport) => (
                      <SelectItem key={airport.value} value={airport.value}>
                        {airport.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Summary */}
        <div className="space-y-4">
          <FeeSummary numberOfPersons={numberOfPersons} visaType={visaType} />
        </div>
      </div>

      <div className="flex justify-end">
        <Button 
          onClick={onContinue}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          disabled={!visaType || !entryDate || !exitDate}
        >
          CONTINUE TO APPLICATION
          <CheckCircle className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
