import VisaApplicationTabs from '@/components/public/vietnam-evisa/visa-application-tabs';

export default function VietnamEVisaPage() {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-2 py-4 md:py-6 lg:py-8 lg:px-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg px-2 py-4 md:py-6 lg:py-8 lg:px-4">
          <h1 className="text-xl md:text-3xl font-bold mb-2">Vietnam Visa Application Form</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4 md:mb-8">Complete your visa application in 3 easy steps</p>
          
          <VisaApplicationTabs />
        </div>
      </div>
    </div>
  );
}
