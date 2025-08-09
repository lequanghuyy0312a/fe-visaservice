"use client";

import { useState } from 'react';
import { PersonData, ApplicationData } from './types';
import VisaOptionsTab from './visa-options-tab';
import ApplicationDetailsTab from './application-details-tab';
import ReviewPaymentTab from './review-payment-tab';

export default function VisaApplicationTabs() {
  const [activeTab, setActiveTab] = useState(1);
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    numberOfPersons: 1,
    visaType: '',
    purposeOfEntry: '',
    entryDate: '',
    exitDate: '',
    arrivalPort: '',
    exitCheckpoint: '',
    processingTime: 'normal',
    persons: [
      {
        id: 1,
        firstName: '', lastName: '', email: '', phone: '', nationality: '',
        occupation: '', passportNumber: '', passportIssueDate: '', passportExpiryDate: '',
        dateOfBirth: '', placeOfBirth: '', gender: '', maritalStatus: '',
        fatherName: '', motherName: '', address: '', city: '', country: '', postalCode: ''
      }
    ]
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tabNumber: number) => {
    setActiveTab(tabNumber);
    scrollToTop();
  };

  const handleNumberOfPersonsChange = (value: string) => {
    const num = parseInt(value);
    const newPersons = Array.from({ length: num }, (_, index) => {
      if (applicationData.persons[index]) {
        return applicationData.persons[index];
      }
      return {
        id: index + 1,
        firstName: '', lastName: '', email: '', phone: '', nationality: '',
        occupation: '', passportNumber: '', passportIssueDate: '', passportExpiryDate: '',
        dateOfBirth: '', placeOfBirth: '', gender: '', maritalStatus: '',
        fatherName: '', motherName: '', address: '', city: '', country: '', postalCode: ''
      };
    });
    
    setApplicationData(prev => ({
      ...prev,
      numberOfPersons: num,
      persons: newPersons
    }));
  };

  const updatePersonData = (personId: number, field: keyof PersonData, value: string) => {
    setApplicationData(prev => ({
      ...prev,
      persons: prev.persons.map(person => 
        person.id === personId ? { ...person, [field]: value } : person
      )
    }));
  };

  const updateApplicationField = (field: keyof ApplicationData, value: string) => {
    setApplicationData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex border-b-2 border-gray-200 dark:border-gray-700 mb-6 bg-white dark:bg-gray-800 rounded-t-lg shadow-sm">
        {[1, 2, 3].map((tabNumber) => (
          <button
            key={tabNumber}
            className={`flex-1 px-2 py-1 md:px-4 md:py-3 font-semibold transition-all duration-300 ${
              activeTab === tabNumber
                ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700'
            } ${tabNumber === 1 ? 'rounded-tl-lg' : ''} ${tabNumber === 3 ? 'rounded-tr-lg' : ''}`}
            onClick={() => handleTabChange(tabNumber)}
          >
            <div className="flex items-center justify-center space-x-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                activeTab === tabNumber 
                  ? 'bg-white text-red-600' 
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
              }`}>
                {tabNumber}
              </span>
              <span className="text-sm">
                {tabNumber === 1 && 'Visa Options'}
                {tabNumber === 2 && 'Application Details'}
                {tabNumber === 3 && 'Review & Payment'}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 1 && (
        <VisaOptionsTab
          numberOfPersons={applicationData.numberOfPersons}
          visaType={applicationData.visaType}
          purposeOfEntry={applicationData.purposeOfEntry}
          entryDate={applicationData.entryDate}
          exitDate={applicationData.exitDate}
          arrivalPort={applicationData.arrivalPort}
          exitCheckpoint={applicationData.exitCheckpoint}
          onNumberOfPersonsChange={handleNumberOfPersonsChange}
          onVisaTypeChange={(value) => updateApplicationField('visaType', value)}
          onPurposeOfEntryChange={(value) => updateApplicationField('purposeOfEntry', value)}
          onEntryDateChange={(value) => updateApplicationField('entryDate', value)}
          onExitDateChange={(value) => updateApplicationField('exitDate', value)}
          onArrivalPortChange={(value) => updateApplicationField('arrivalPort', value)}
          onExitCheckpointChange={(value) => updateApplicationField('exitCheckpoint', value)}
          onContinue={() => handleTabChange(2)}
        />
      )}

      {activeTab === 2 && (
        <ApplicationDetailsTab
          persons={applicationData.persons}
          onUpdatePerson={updatePersonData}
          onPrevious={() => handleTabChange(1)}
          onContinue={() => handleTabChange(3)}
        />
      )}

      {activeTab === 3 && (
        <ReviewPaymentTab
          onPrevious={() => handleTabChange(2)}
          onSubmit={() => {
            // Handle form submission
            console.log('Submitting application:', applicationData);
          }}
        />
      )}
    </div>
  );
}
