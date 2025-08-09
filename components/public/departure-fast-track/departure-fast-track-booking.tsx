"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { TravelerData, DepartureFastTrackData } from './types';
import DepartureOptionsTab from './departure-options-tab';
import TravelerInformationTab from './traveler-information-tab';
import ReviewPaymentTab from './review-payment-tab';
import FeeSummary from './fee-summary';

export default function DepartureFastTrackBooking() {
  const [activeTab, setActiveTab] = useState(1);
  const [numberOfTravelers, setNumberOfTravelers] = useState(1);
  const [serviceType, setServiceType] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [selectedAirport, setSelectedAirport] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [travelers, setTravelers] = useState<TravelerData[]>([
    {
      id: 1,
      firstName: '', lastName: '', email: '', phone: '', nationality: '',
      passportNumber: '', flightNumber: '', departureTime: ''
    }
  ]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tabNumber: number) => {
    setActiveTab(tabNumber);
    scrollToTop();
  };

  const handleNumberOfTravelersChange = (value: string) => {
    const num = parseInt(value);
    setNumberOfTravelers(num);
    
    const newTravelers = Array.from({ length: num }, (_, index) => {
      if (travelers[index]) {
        return travelers[index];
      }
      return {
        id: index + 1,
        firstName: '', lastName: '', email: '', phone: '', nationality: '',
        passportNumber: '', flightNumber: '', departureTime: ''
      };
    });
    setTravelers(newTravelers);
  };

  const updateTravelerData = (travelerId: number, field: keyof TravelerData, value: string) => {
    setTravelers(prev => prev.map(traveler => 
      traveler.id === travelerId ? { ...traveler, [field]: value } : traveler
    ));
  };

  const handleSubmitBooking = () => {
    const bookingData: DepartureFastTrackData = {
      numberOfTravelers,
      serviceType,
      travelers,
      contactEmail,
      contactPhone,
      specialRequests
    };
    
    console.log('Booking submitted:', bookingData);
    // Here you would typically send the data to your backend
    alert('Booking submitted successfully! You will receive a confirmation email shortly.');
  };

  const canProceedFromTab1 = serviceType && numberOfTravelers > 0 && contactEmail && contactPhone && selectedAirport;
  const canProceedFromTab2 = travelers.every(t => 
    t.firstName && t.lastName && t.email && t.phone && t.nationality && t.passportNumber && t.flightNumber && t.departureTime
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Departure Fast-Track Service
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Book your departure fast-track service for a smooth airport experience</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-2 border-gray-200 dark:border-gray-700 mb-6 bg-white dark:bg-gray-800 rounded-t-lg shadow-sm">
          {[1, 2, 3].map((tabNumber) => (
            <button
              key={tabNumber}
              className={`flex-1 px-4 py-3 font-semibold transition-all duration-300 ${
                activeTab === tabNumber
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
              } ${tabNumber === 1 ? 'rounded-tl-lg' : ''} ${tabNumber === 3 ? 'rounded-tr-lg' : ''}`}
              onClick={() => handleTabChange(tabNumber)}
            >
              <div className="flex items-center justify-center space-x-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  activeTab === tabNumber ? 'bg-white text-red-600' : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                }`}>
                  {tabNumber}
                </span>
                <span className="text-sm">
                  {tabNumber === 1 && 'Departure Options'}
                  {tabNumber === 2 && "Traveler's Information"}
                  {tabNumber === 3 && 'Review & Submit'}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 1 && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Form */}
            <div className="lg:col-span-2">
              <DepartureOptionsTab
                numberOfTravelers={numberOfTravelers}
                serviceType={serviceType}
                contactEmail={contactEmail}
                contactPhone={contactPhone}
                selectedAirport={selectedAirport}
                specialRequests={specialRequests}
                onNumberOfTravelersChange={handleNumberOfTravelersChange}
                onServiceTypeChange={setServiceType}
                onContactEmailChange={setContactEmail}
                onContactPhoneChange={setContactPhone}
                onAirportChange={setSelectedAirport}
                onSpecialRequestsChange={setSpecialRequests}
              />
            </div>

            {/* Right Column - Summary */}
            <div className="space-y-4">
              <FeeSummary
                numberOfTravelers={numberOfTravelers}
                serviceType={serviceType}
              />
            </div>
          </div>
        )}

        {activeTab === 2 && (
          <TravelerInformationTab
            travelers={travelers}
            onUpdateTravelerData={updateTravelerData}
          />
        )}

        {activeTab === 3 && (
          <ReviewPaymentTab
            travelers={travelers}
            serviceType={serviceType}
            numberOfTravelers={numberOfTravelers}
            contactEmail={contactEmail}
            contactPhone={contactPhone}
            selectedAirport={selectedAirport}
            specialRequests={specialRequests}
            termsAccepted={termsAccepted}
            onTermsAcceptedChange={setTermsAccepted}
            onSubmitBooking={handleSubmitBooking}
          />
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6">
          {activeTab > 1 && (
            <Button 
              onClick={() => handleTabChange(activeTab - 1)}
              variant="outline"
              className="px-6 py-3 font-semibold rounded-lg border-2 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              ← PREVIOUS STEP
            </Button>
          )}
          
          {activeTab < 3 ? (
            <Button 
              onClick={() => handleTabChange(activeTab + 1)}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ml-auto"
              disabled={
                (activeTab === 1 && !canProceedFromTab1) ||
                (activeTab === 2 && !canProceedFromTab2)
              }
            >
              CONTINUE
              <CheckCircle className="h-4 w-4 ml-2" />
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
