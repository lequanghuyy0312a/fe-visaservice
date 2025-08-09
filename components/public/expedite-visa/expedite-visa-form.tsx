"use client";

import { useState } from 'react';
import { VisaData } from './types';
import VisaOptionsTab from './visa-options-tab';
import ApplicantDetailsTab from './applicant-details-tab';
import ReviewPaymentTab from './review-payment-tab';
import FeeSummary from './fee-summary';

export default function ExpediteVisaForm() {
  const [activeTab, setActiveTab] = useState(1);
  const [numberOfVisas, setNumberOfVisas] = useState(2);
  const [entryPort, setEntryPort] = useState('noi-bai');
  const [processingTime, setProcessingTime] = useState('urgent-2-hours');
  const [visas, setVisas] = useState<VisaData[]>([
    { id: 1, eVisaCode: 'E2565158RAGK607900012', email: 'ochealfoy@gmail.com', dateOfBirth: '15/06/1999' },
    { id: 2, eVisaCode: 'E2565158RAGK607900009', email: 'ochealfoy@gmail.com', dateOfBirth: '15/06/1999' }
  ]);
  const [customerName, setCustomerName] = useState('MAYER BALA25');
  const [primaryEmail, setPrimaryEmail] = useState('ochealfoy@gmail.com');
  const [confirmEmail, setConfirmEmail] = useState('ochealfoy@gmail.com');
  const [countryCode, setCountryCode] = useState('+55');
  const [phoneNumber, setPhoneNumber] = useState('908801200');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tabNumber: number) => {
    setActiveTab(tabNumber);
    scrollToTop();
  };

  const handleNumberOfVisasChange = (value: string) => {
    const num = parseInt(value);
    setNumberOfVisas(num);
    
    const newVisas = Array.from({ length: num }, (_, index) => {
      if (visas[index]) {
        return visas[index];
      }
      return {
        id: index + 1,
        eVisaCode: `E2565158RAGK60790000${index + 1}`,
        email: 'ochealfoy@gmail.com',
        dateOfBirth: '15/06/1999'
      };
    });
    setVisas(newVisas);
  };

  const updateVisaData = (visaId: number, field: keyof VisaData, value: string) => {
    setVisas(prev => prev.map(visa => 
      visa.id === visaId ? { ...visa, [field]: value } : visa
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Vietnam Expedited E-Visa Application Form</h1>
          <p className="text-gray-600 dark:text-gray-400">Fast-track your pending e-visa application</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-2 border-gray-200 dark:border-gray-700 mb-6 bg-white dark:bg-gray-800 rounded-t-lg shadow-sm">
          {[1, 2, 3].map((tabNumber) => (
            <button
              key={tabNumber}
              className={`flex-1 px-4 py-3 font-semibold transition-all duration-300 ${
                activeTab === tabNumber
                  ? 'bg-gradient-to-r from-red-600 to-red-700 dark:from-red-500 dark:to-red-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              } ${tabNumber === 1 ? 'rounded-tl-lg' : ''} ${tabNumber === 3 ? 'rounded-tr-lg' : ''}`}
              onClick={() => handleTabChange(tabNumber)}
            >
              <div className="flex items-center justify-center space-x-2">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  activeTab === tabNumber ? 'bg-white text-red-600 dark:text-red-500' : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                }`}>
                  {tabNumber}
                </span>
                <span className="text-sm">
                  {tabNumber === 1 && 'Visa Options'}
                  {tabNumber === 2 && 'Applicant Details'}
                  {tabNumber === 3 && 'Review & Payment'}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tab 1 - Visa Options */}
            {activeTab === 1 && (
              <VisaOptionsTab
                numberOfVisas={numberOfVisas}
                entryPort={entryPort}
                processingTime={processingTime}
                onNumberOfVisasChange={handleNumberOfVisasChange}
                onEntryPortChange={setEntryPort}
                onProcessingTimeChange={setProcessingTime}
                onNextTab={() => handleTabChange(2)}
              />
            )}

            {/* Tab 2 - Applicant Details */}
            {activeTab === 2 && (
              <ApplicantDetailsTab
                visas={visas}
                customerName={customerName}
                primaryEmail={primaryEmail}
                confirmEmail={confirmEmail}
                countryCode={countryCode}
                phoneNumber={phoneNumber}
                onUpdateVisaData={updateVisaData}
                onCustomerNameChange={setCustomerName}
                onPrimaryEmailChange={setPrimaryEmail}
                onConfirmEmailChange={setConfirmEmail}
                onCountryCodeChange={setCountryCode}
                onPhoneNumberChange={setPhoneNumber}
                onPrevTab={() => handleTabChange(1)}
                onNextTab={() => handleTabChange(3)}
              />
            )}

            {/* Tab 3 - Review & Payment */}
            {activeTab === 3 && (
              <ReviewPaymentTab
                acceptTerms={acceptTerms}
                onAcceptTermsChange={setAcceptTerms}
                onPrevTab={() => handleTabChange(2)}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FeeSummary
              numberOfVisas={numberOfVisas}
              entryPort={entryPort}
              processingTime={processingTime}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
