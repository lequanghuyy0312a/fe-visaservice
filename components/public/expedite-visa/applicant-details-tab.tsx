"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { VisaData } from './types';
import { countryCodes } from './constants';

interface ApplicantDetailsTabProps {
  visas: VisaData[];
  customerName: string;
  primaryEmail: string;
  confirmEmail: string;
  countryCode: string;
  phoneNumber: string;
  onUpdateVisaData: (visaId: number, field: keyof VisaData, value: string) => void;
  onCustomerNameChange: (value: string) => void;
  onPrimaryEmailChange: (value: string) => void;
  onConfirmEmailChange: (value: string) => void;
  onCountryCodeChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  onPrevTab: () => void;
  onNextTab: () => void;
}

export default function ApplicantDetailsTab({
  visas,
  customerName,
  primaryEmail,
  confirmEmail,
  countryCode,
  phoneNumber,
  onUpdateVisaData,
  onCustomerNameChange,
  onPrimaryEmailChange,
  onConfirmEmailChange,
  onCountryCodeChange,
  onPhoneNumberChange,
  onPrevTab,
  onNextTab
}: ApplicantDetailsTabProps) {
  return (
    <div className="md:space-y-2 md:space-y-6">
      <div className="text-center mb-2 md:mb-6">
        <i className="text-gray-600 dark:text-gray-400 italic text-sm md:text-md">Please provide the visa information for each applicant</i>
      </div>

      {visas.map((visa, index) => (
        <Card key={visa.id} className="shadow-lg border-0 bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 py-2 md:py-3">
            <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Visa #{visa.id}</CardTitle>
          </CardHeader>
          <CardContent className="p-2 space-y-2 md:p-6 md:space-y-4">
            <div>
              <Label htmlFor={`eVisaCode-${visa.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                E-Visa Code *
              </Label>
              <Input
                id={`eVisaCode-${visa.id}`}
                value={visa.eVisaCode}
                onChange={(e) => onUpdateVisaData(visa.id, 'eVisaCode', e.target.value)}
                className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                This is a unique code that is generated when you apply on the official website.
              </p>
            </div>

            <div>
              <Label htmlFor={`email-${visa.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Email *
              </Label>
              <Input
                id={`email-${visa.id}`}
                type="email"
                value={visa.email}
                onChange={(e) => onUpdateVisaData(visa.id, 'email', e.target.value)}
                className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                This is the email that you used for the e-visa application on the official website.
              </p>
            </div>

            <div>
              <Label htmlFor={`dateOfBirth-${visa.id}`} className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                Date of birth *
              </Label>
              <Input
                id={`dateOfBirth-${visa.id}`}
                value={visa.dateOfBirth}
                onChange={(e) => onUpdateVisaData(visa.id, 'dateOfBirth', e.target.value)}
                placeholder="DD/MM/YYYY"
                className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Date of birth that you used for the e-visa application on the official website.
              </p>
            </div>
          </CardContent>
        </Card>
      ))}

      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 py-2 md:py-3">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="p-2 space-y-2 md:p-6 md:space-y-4">
          <div>
            <Label htmlFor="customerName" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 md:mb-2 block">
              Customer Name
            </Label>
            <Input
              id="customerName"
              value={customerName}
              onChange={(e) => onCustomerNameChange(e.target.value)}
              className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="primaryEmail" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 md:mb-2 block">
                Primary Email
              </Label>
              <Input
                id="primaryEmail"
                type="email"
                value={primaryEmail}
                onChange={(e) => onPrimaryEmailChange(e.target.value)}
                className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
            </div>
            <div>
              <Label htmlFor="confirmEmail" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 md:mb-2 block">
                Confirm Email
              </Label>
              <Input
                id="confirmEmail"
                type="email"
                value={confirmEmail}
                onChange={(e) => onConfirmEmailChange(e.target.value)}
                className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
            </div>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Your most frequently used email, we will send E-visa to this email.
          </p>

          <div>
            <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 md:mb-2 block">
              Mobile Phone *
            </Label>
            <div className="flex gap-2">
              <Select value={countryCode} onValueChange={onCountryCodeChange}>
                <SelectTrigger className="w-32 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                  {countryCodes.map((code) => (
                    <SelectItem key={code.value} value={code.value} className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">
                      {code.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                value={phoneNumber}
                onChange={(e) => onPhoneNumberChange(e.target.value)}
                placeholder="Phone number"
                className="flex-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              This is important, we will contact you in case your email does not work.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-2">
        <Button 
          onClick={onPrevTab}
          variant="outline"
          className="px-6 py-3 font-semibold rounded-lg border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          ← BACK
        </Button>
        <Button 
          onClick={onNextTab}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          NEXT →
        </Button>
      </div>
    </div>
  );
}
