"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Calendar, User } from 'lucide-react';
import { PersonData } from './types';
import { nationalities } from './constants';

interface PersonFormProps {
  person: PersonData;
  onUpdate: (field: keyof PersonData, value: string) => void;
}

export default function PersonForm({ person, onUpdate }: PersonFormProps) {
  return (
    <Card className="mb-6 shadow-lg border-0 bg-white dark:bg-gray-800">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-b py-3">
        <CardTitle className="text-lg flex items-center">
          <User className="h-4 w-4 mr-2 text-blue-600 dark:text-blue-400" />
          PERSON #{person.id}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-2 md:p-6 space-y-6">
        {/* Photo Upload Section */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg border border-purple-200 dark:border-purple-700">
          <h4 className="font-bold mb-3 flex items-center text-purple-800 dark:text-purple-300">
            <Upload className="h-4 w-4 mr-2" />
            1. PHOTO INFORMATION
          </h4>
          <p className="text-sm text-purple-700 dark:text-purple-300 mb-4">
            Please upload a recent passport-style photo (JPEG format, max 2MB)
          </p>
          <div className="flex gap-4">
            <div className="w-24 h-32 bg-white dark:bg-gray-700 border-2 border-dashed border-purple-300 dark:border-purple-600 rounded-lg flex items-center justify-center shadow-inner">
              <Upload className="h-6 w-6 text-purple-400" />
            </div>
            <div className="flex-1">
              <Input type="file" accept="image/*" className="mb-2 border-purple-200 dark:border-purple-600 focus:border-purple-400 h-9" />
              <div className="bg-white dark:bg-gray-700 p-2 rounded-lg border border-purple-200 dark:border-purple-600">
                <p className="text-xs text-purple-600 dark:text-purple-300 font-medium">Photo requirements:</p>
                <ul className="text-xs text-purple-600 dark:text-purple-300 mt-1 space-y-0.5">
                  <li>• Recent photo (taken within 6 months)</li>
                  <li>• White or light background</li>
                  <li>• 4x6cm size, clear face visibility</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
          <h4 className="font-bold mb-4 flex items-center text-green-800 dark:text-green-300">
            <User className="h-4 w-4 mr-2" />
            2. CONTACT INFORMATION
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor={`firstName-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                First Name *
              </Label>
              <Input
                id={`firstName-${person.id}`}
                value={person.firstName}
                onChange={(e) => onUpdate('firstName', e.target.value)}
                placeholder="Enter first name"
                className="h-9 border-green-200 dark:border-green-600 focus:border-green-400"
              />
            </div>
            <div>
              <Label htmlFor={`lastName-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Last Name *
              </Label>
              <Input
                id={`lastName-${person.id}`}
                value={person.lastName}
                onChange={(e) => onUpdate('lastName', e.target.value)}
                placeholder="Enter last name"
                className="h-9 border-green-200 dark:border-green-600 focus:border-green-400"
              />
            </div>
            <div>
              <Label htmlFor={`email-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Email Address *
              </Label>
              <Input
                id={`email-${person.id}`}
                type="email"
                value={person.email}
                onChange={(e) => onUpdate('email', e.target.value)}
                placeholder="Enter email address"
                className="h-9 border-green-200 dark:border-green-600 focus:border-green-400"
              />
            </div>
            <div>
              <Label htmlFor={`phone-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Phone Number *
              </Label>
              <Input
                id={`phone-${person.id}`}
                value={person.phone}
                onChange={(e) => onUpdate('phone', e.target.value)}
                placeholder="Enter phone number"
                className="h-9 border-green-200 dark:border-green-600 focus:border-green-400"
              />
            </div>
            <div>
              <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Nationality *
              </Label>
              <Select
                value={person.nationality}
                onValueChange={(value) => onUpdate('nationality', value)}
              >
                <SelectTrigger className="h-9 border-green-200 dark:border-green-600 focus:border-green-400">
                  <SelectValue placeholder="Select nationality" />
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
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
          <h4 className="font-bold mb-4 flex items-center text-blue-800 dark:text-blue-300">
            <Calendar className="h-4 w-4 mr-2" />
            3. PERSONAL INFORMATION
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor={`passportNumber-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Passport Number *
              </Label>
              <Input
                id={`passportNumber-${person.id}`}
                value={person.passportNumber}
                onChange={(e) => onUpdate('passportNumber', e.target.value)}
                placeholder="Enter passport number"
                className="h-9 border-blue-200 dark:border-blue-600 focus:border-blue-400"
              />
            </div>
            <div>
              <Label htmlFor={`dateOfBirth-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Date of Birth *
              </Label>
              <Input
                id={`dateOfBirth-${person.id}`}
                type="date"
                value={person.dateOfBirth}
                onChange={(e) => onUpdate('dateOfBirth', e.target.value)}
                className="h-9 border-blue-200 dark:border-blue-600 focus:border-blue-400"
              />
            </div>
            <div>
              <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Gender *
              </Label>
              <Select
                value={person.gender}
                onValueChange={(value) => onUpdate('gender', value)}
              >
                <SelectTrigger className="h-9 border-blue-200 dark:border-blue-600 focus:border-blue-400">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor={`passportIssueDate-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Passport Issue Date *
              </Label>
              <Input
                id={`passportIssueDate-${person.id}`}
                type="date"
                value={person.passportIssueDate}
                onChange={(e) => onUpdate('passportIssueDate', e.target.value)}
                className="h-9 border-blue-200 dark:border-blue-600 focus:border-blue-400"
              />
            </div>
            <div>
              <Label htmlFor={`passportExpiryDate-${person.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Passport Expiry Date *
              </Label>
              <Input
                id={`passportExpiryDate-${person.id}`}
                type="date"
                value={person.passportExpiryDate}
                onChange={(e) => onUpdate('passportExpiryDate', e.target.value)}
                className="h-9 border-blue-200 dark:border-blue-600 focus:border-blue-400"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
