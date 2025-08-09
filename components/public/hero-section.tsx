"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Search, Mail, Plane, Clock } from 'lucide-react';
import Image from 'next/image';

const mockNationalities = [
  { code: 'US', name: 'United States', visaRequired: false },
  { code: 'UK', name: 'United Kingdom', visaRequired: false },
  { code: 'DE', name: 'Germany', visaRequired: false },
  { code: 'FR', name: 'France', visaRequired: false },
  { code: 'JP', name: 'Japan', visaRequired: false },
  { code: 'KR', name: 'South Korea', visaRequired: false },
  { code: 'AU', name: 'Australia', visaRequired: false },
  { code: 'CA', name: 'Canada', visaRequired: false },
  { code: 'CN', name: 'China', visaRequired: true },
  { code: 'IN', name: 'India', visaRequired: true },
  { code: 'BD', name: 'Bangladesh', visaRequired: true },
  { code: 'PK', name: 'Pakistan', visaRequired: true },
];

export default function HeroSection() {
  const [selectedNationality, setSelectedNationality] = useState<string>('');
  const [checkResult, setCheckResult] = useState<any>(null);

  const handleCheck = () => {
    if (!selectedNationality) return;
    
    const nationality = mockNationalities.find(n => n.code === selectedNationality);
    if (nationality) {
      setCheckResult(nationality);
    }
  };

  return (
    <div className="dark:bg-gray-800 from-blue-50 to-green-50 min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="relative">
            <Image
              src="/traveling-woman.png"
              alt="Woman with luggage and passport"
              width={500}
              height={600}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                <span className="text-orange-400 font-script text-3xl lg:text-4xl block mb-2">
                  Welcome To
                </span>
                <span className="text-teal-600">
                  VIETNAM VISA SERVICES
                </span>
              </h1>
              
              {/* 100% Guaranteed Badge */}
              <div className="flex justify-center lg:justify-start mb-6">
                <div className="relative">
                  <Badge className="bg-blue-600 px-6 py-3 text-lg font-bold rounded-full">
                    100% GUARANTEED
                  </Badge>
                  <div className="absolute -top-1 -right-1">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs">★</span>
                    </div>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl lg:text-3xl font-bold text-red-500 mb-4">
                The Most Trusted Vietnam Visa,<br />
                Immigration & Expatriate Consultant
              </h2>
              
              <p className="text-lg italic">
                For the purpose of Tourist, Business, Working, Visiting relatives.
              </p>
            </div>
          </div>
        </div>

        {/* Apply Section */}
        <div className="text-center mt-16 mb-12">
          <h3 className="text-3xl font-bold mb-8">
            Apply for Vietnam Visa Services
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
                className="bg-gray-700 hover:bg-gray-900 dark:bg-gray-400 dark:hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold"

              onClick={() => window.location.href = '/apply-visa'}
            >
              <FileText className="mr-2 h-5 w-5" />
              Vietnam Visa Application
            </Button>
            <Button 
              className="bg-gray-700 hover:bg-gray-900 dark:bg-gray-400 dark:hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold"
              onClick={() => window.location.href = '/airport-services'}
            >
              <Plane className="mr-2 h-5 w-5" />
              Airport Fast-Track
            </Button>
          </div>
        </div>

        {/* Visa Check Section */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-8">
            Do I need a visa to Vietnam?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <Select value={selectedNationality} onValueChange={setSelectedNationality}>
              <SelectTrigger className="w-full sm:w-64 h-12">
                <SelectValue placeholder="Select your nationality" />
              </SelectTrigger>
              <SelectContent>
                {mockNationalities.map((nationality) => (
                  <SelectItem key={nationality.code} value={nationality.code}>
                    {nationality.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              onClick={handleCheck}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 h-12 font-bold"
              disabled={!selectedNationality}
            >
              CHECK
            </Button>
          </div>

          {/* Check Result */}
          {checkResult && (
            <Card className="max-w-md mx-auto mt-6">
              <CardContent className="p-6">
                <div className="text-center">
                  <h4 className="font-bold text-lg mb-2">{checkResult.name}</h4>
                  {checkResult.visaRequired ? (
                    <div className="text-red-600">
                      <p className="font-semibold">Visa Required</p>
                      <p className="text-sm mt-2">You need to apply for a visa before traveling to Vietnam.</p>
                    </div>
                  ) : (
                    <div className="text-green-600">
                      <p className="font-semibold">Visa Exemption</p>
                      <p className="text-sm mt-2">You can enter Vietnam without a visa for up to 45 days.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* How to Get Visa Section */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-4">
            How to get Vietnam visa
          </h3>
          <p className="mb-12">Get your visa in just 3 easy steps</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-bold text-lg mb-2">Step 1: Fill in online application form</h4>
              <p className="text-sm">
                Complete the online application form with your details
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-red-600" />
              </div>
              <h4 className="font-bold text-lg mb-2">Step 2: Review application and make payment</h4>
              <p className="text-sm">
                Review your application details and complete the payment
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-bold text-lg mb-2">Step 3: Get approval letter via email</h4>
              <p className="text-sm">
                Receive your visa approval letter directly to your email
              </p>
            </div>
          </div>
        </div>

        {/* General Section */}
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-red-500 mb-8">
            GENERAL
          </h3>
          <div className="max-w-4xl mx-auto text-left">
            <p className="mb-4">
              Vietnamese visa is a type of travel document granted by competent Vietnamese authorities, providing permission to travel to and enter Viet Nam.
            </p>
            <p>
              Viet Nam e-Visa is valid for a maximum of 90 days, for single or multiple entries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
