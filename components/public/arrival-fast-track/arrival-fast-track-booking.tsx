"use client";

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ArrivalOptionsTab from './arrival-options-tab';
import TravelerInformationTab from './traveler-information-tab';
import ReviewPaymentTab from './review-payment-tab';
import FeeSummary from './fee-summary';
import { BookingData, TravelerData } from './types';

export default function ArrivalFastTrackBooking() {
  const [activeTab, setActiveTab] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    serviceType: '',
    priority: '',
    meetLocation: '',
    flightNumber: '',
    date: '',
    time: '',
    travelers: 1,
    visaStatus: '',
    contactName: '',
    email: '',
    confirmEmail: '',
    phone: '',
    specialRequest: '',
    travelersData: [{ id: 1, fullName: '' }]
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const updateBookingData = (field: keyof BookingData, value: any) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const updateTravelersCount = (count: number) => {
    const newTravelersData = Array.from({ length: count }, (_, index) => {
      if (bookingData.travelersData[index]) {
        return bookingData.travelersData[index];
      }
      return { id: index + 1, fullName: '' };
    });
    
    setBookingData(prev => ({
      ...prev,
      travelers: count,
      travelersData: newTravelersData
    }));
  };

  const updateTravelerData = (travelerId: number, field: keyof TravelerData, value: any) => {
    setBookingData(prev => ({
      ...prev,
      travelersData: prev.travelersData.map(traveler =>
        traveler.id === travelerId ? { ...traveler, [field]: value } : traveler
      )
    }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    console.log('Booking submitted:', bookingData);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="shadow-lg border-0 dark:bg-gray-800 dark:border-gray-700">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Thank you!</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your booking is submitted successfully.<br/>
              Please check your email by signing in your registered email to make sure that you send us correct information.<br/>
              We will contact you shortly before processing.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              - Vietnam Immigration - Passport & Visa Services Team! -
            </p>
            <Button 
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800"
            >
              Make a new booking
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Tab Navigation */}
      <div className="flex border-b-2 border-gray-200 dark:border-gray-700 mb-6 bg-white dark:bg-gray-800 rounded-t-lg shadow-sm">
        {[
          { id: 1, label: 'Arrival Option' },
          { id: 2, label: "Traveler's Information" },
          { id: 3, label: 'Review & Submit' }
        ].map((tab) => (
          <button
            key={tab.id}
            className={`flex-1 px-4 py-3 font-semibold transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700'
            } ${tab.id === 1 ? 'rounded-tl-lg' : ''} ${tab.id === 3 ? 'rounded-tr-lg' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <div className="flex items-center justify-center space-x-2">
              <span className="text-sm">{tab.label}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {activeTab === 1 && (
            <ArrivalOptionsTab
              bookingData={bookingData}
              updateBookingData={updateBookingData}
              updateTravelersCount={updateTravelersCount}
              onNext={() => setActiveTab(2)}
            />
          )}

          {activeTab === 2 && (
            <TravelerInformationTab
              bookingData={bookingData}
              updateTravelerData={updateTravelerData}
              onNext={() => setActiveTab(3)}
              onBack={() => setActiveTab(1)}
            />
          )}

          {activeTab === 3 && (
            <ReviewPaymentTab
              acceptTerms={acceptTerms}
              setAcceptTerms={setAcceptTerms}
              onSubmit={handleSubmit}
              onBack={() => setActiveTab(2)}
            />
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="space-y-4">
          <FeeSummary bookingData={bookingData} />
        </div>
      </div>
    </div>
  );
}
