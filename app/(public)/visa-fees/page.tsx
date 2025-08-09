import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function VisaFeesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-gray-100 dark:bg-gray-800 dark:text-gray-100 text-gray-900">
      {/* Header with title and button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold">Visa Fees</h1>
        <Link href="/vietnam-e-visa">
          <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-lg font-semibold">
            APPLY VISA NOW
          </Button>
        </Link>
      </div>

      {/* Content */}
      <div className="grid gap-8">
        {/* Visa Types and Fees */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-red-600">Vietnam Visa Fees Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Visa Type</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Duration</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Entries</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Government Fee</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Service Fee</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Total Fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3">Tourist Visa</td>
                    <td className="border border-gray-300 px-4 py-3">30 days</td>
                    <td className="border border-gray-300 px-4 py-3">Single</td>
                    <td className="border border-gray-300 px-4 py-3">$25</td>
                    <td className="border border-gray-300 px-4 py-3">$15</td>
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-red-600">$40</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3">Tourist Visa</td>
                    <td className="border border-gray-300 px-4 py-3">30 days</td>
                    <td className="border border-gray-300 px-4 py-3">Multiple</td>
                    <td className="border border-gray-300 px-4 py-3">$50</td>
                    <td className="border border-gray-300 px-4 py-3">$15</td>
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-red-600">$65</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3">Tourist Visa</td>
                    <td className="border border-gray-300 px-4 py-3">90 days</td>
                    <td className="border border-gray-300 px-4 py-3">Single</td>
                    <td className="border border-gray-300 px-4 py-3">$25</td>
                    <td className="border border-gray-300 px-4 py-3">$20</td>
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-red-600">$45</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3">Tourist Visa</td>
                    <td className="border border-gray-300 px-4 py-3">90 days</td>
                    <td className="border border-gray-300 px-4 py-3">Multiple</td>
                    <td className="border border-gray-300 px-4 py-3">$50</td>
                    <td className="border border-gray-300 px-4 py-3">$20</td>
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-red-600">$70</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3">Business Visa</td>
                    <td className="border border-gray-300 px-4 py-3">30 days</td>
                    <td className="border border-gray-300 px-4 py-3">Single</td>
                    <td className="border border-gray-300 px-4 py-3">$25</td>
                    <td className="border border-gray-300 px-4 py-3">$20</td>
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-red-600">$45</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3">Business Visa</td>
                    <td className="border border-gray-300 px-4 py-3">90 days</td>
                    <td className="border border-gray-300 px-4 py-3">Multiple</td>
                    <td className="border border-gray-300 px-4 py-3">$50</td>
                    <td className="border border-gray-300 px-4 py-3">$25</td>
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-red-600">$75</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Processing Time */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-red-600">Processing Time & Rush Service</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Standard Processing</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-200">
                  <li>• Normal processing: 2-3 business days</li>
                  <li>• Rush processing: 1 business day (+$10)</li>
                  <li>• Super rush: Same day (+$25)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Additional Services</h3>
                <ul className="space-y-2 text-gray-600  dark:text-gray-200">
                  <li>• Airport pickup letter: +$5</li>
                  <li>• Car pickup service: +$15</li>
                  <li>• Private airport transfer: +$45</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-red-600">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6 ">
              <div>
                <h3 className="font-semibold mb-3">Accepted Payment Methods</h3>
                <div className="flex flex-wrap gap-4 items-center">
                  <img src="/visa-card-logo.png" alt="Visa" className="h-8" />
                  <img src="/mastercard-logo.png" alt="Mastercard" className="h-8" />
                  <img src="/american-express-logo.png" alt="American Express" className="h-8" />
                  <img src="/paypal-logo.png" alt="PayPal" className="h-8" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Payment Security</h3>
                <ul className="space-y-2 text-gray-600  dark:text-gray-200">
                  <li>• SSL encrypted transactions</li>
                  <li>• PCI DSS compliant</li>
                  <li>• 100% secure payment processing</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-red-600">Important Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    <strong>Note:</strong> All fees are subject to change without prior notice. 
                    Please check the latest fees before submitting your application.
                  </p>
                </div>
              </div>
            </div>
            <ul className="space-y-2 text-gray-600">
              <li>• Fees are non-refundable once the application is processed</li>
              <li>• Government fees may change based on diplomatic relations</li>
              <li>• Group discounts available for 10+ applications</li>
              <li>• Children under 14 years old receive 50% discount on service fees</li>
              <li>• All prices are in USD</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Apply Button */}
      <div className="text-center mt-12">
        <Link href="/vietnam-e-visa">
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-xl font-bold">
            APPLY VISA NOW
          </Button>
        </Link>
        <p className="text-gray-600 mt-4">
          Ready to apply? Start your Vietnam visa application process now!
        </p>
      </div>
    </div>
  );
}
