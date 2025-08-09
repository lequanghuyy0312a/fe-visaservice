import PageContentRenderer from '@/components/public/page-content-renderer';

const pageData = {
  id: 'other-visa-service',
  title: 'Other Visa Services',
  content: `
    <div class="space-y-6">
      <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border">
        <h2 class="text-2xl font-bold text-gray-800 mb-4">Additional Visa Services</h2>
        <p class="text-gray-700 leading-relaxed">
          Beyond standard e-visa services, we offer comprehensive visa solutions for various travel needs and special circumstances.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white border rounded-lg p-6 shadow-sm">
          <h3 class="text-xl font-bold text-gray-900 mb-3">Visa Extension Services</h3>
          <p class="text-gray-600 mb-4">Extend your stay in Vietnam with our professional visa extension services.</p>
          <ul class="list-disc list-inside space-y-1 text-sm text-gray-600">
            <li>Tourist visa extension (up to 30 days)</li>
            <li>Business visa extension (up to 90 days)</li>
            <li>Emergency extension services</li>
            <li>Multiple extension options</li>
          </ul>
          <div class="mt-4 p-3 bg-green-50 rounded-lg">
            <p class="text-sm text-green-800"><strong>Price:</strong> From $45 USD</p>
          </div>
        </div>

        <div class="bg-white border rounded-lg p-6 shadow-sm">
          <h3 class="text-xl font-bold text-gray-900 mb-3">Visa Status Change</h3>
          <p class="text-gray-600 mb-4">Change your visa type while staying in Vietnam.</p>
          <ul class="list-disc list-inside space-y-1 text-sm text-gray-600">
            <li>Tourist to business visa</li>
            <li>Business to work permit</li>
            <li>Temporary residence card</li>
            <li>Investment visa services</li>
          </ul>
          <div class="mt-4 p-3 bg-blue-50 rounded-lg">
            <p class="text-sm text-blue-800"><strong>Price:</strong> From $85 USD</p>
          </div>
        </div>

        <div class="bg-white border rounded-lg p-6 shadow-sm">
          <h3 class="text-xl font-bold text-gray-900 mb-3">Group Visa Services</h3>
          <p class="text-gray-600 mb-4">Special rates and services for group applications.</p>
          <ul class="list-disc list-inside space-y-1 text-sm text-gray-600">
            <li>Group discounts (10+ people)</li>
            <li>Dedicated group coordinator</li>
            <li>Bulk application processing</li>
            <li>Group arrival assistance</li>
          </ul>
          <div class="mt-4 p-3 bg-purple-50 rounded-lg">
            <p class="text-sm text-purple-800"><strong>Discount:</strong> Up to 20% off</p>
          </div>
        </div>

        <div class="bg-white border rounded-lg p-6 shadow-sm">
          <h3 class="text-xl font-bold text-gray-900 mb-3">Emergency Visa Services</h3>
          <p class="text-gray-600 mb-4">Urgent visa processing for emergency situations.</p>
          <ul class="list-disc list-inside space-y-1 text-sm text-gray-600">
            <li>Same-day processing available</li>
            <li>24/7 emergency hotline</li>
            <li>Medical emergency visas</li>
            <li>Family emergency services</li>
          </ul>
          <div class="mt-4 p-3 bg-red-50 rounded-lg">
            <p class="text-sm text-red-800"><strong>Processing:</strong> 2-4 hours</p>
          </div>
        </div>
      </div>

      <div class="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
        <h3 class="text-xl font-bold text-yellow-800 mb-4">Work Permit & Long-term Visa Services</h3>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <h4 class="font-bold text-yellow-800 mb-2">Work Permit Services</h4>
            <ul class="list-disc list-inside space-y-1 text-sm text-yellow-700">
              <li>Work permit application</li>
              <li>Labor contract assistance</li>
              <li>Health check coordination</li>
              <li>Document legalization</li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-yellow-800 mb-2">Long-term Visas</h4>
            <ul class="list-disc list-inside space-y-1 text-sm text-yellow-700">
              <li>1-year multiple entry visa</li>
              <li>Investment visa (5 years)</li>
              <li>Retirement visa services</li>
              <li>Family reunion visas</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-gray-50 p-6 rounded-lg">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Additional Services</h3>
        <div class="grid md:grid-cols-3 gap-4">
          <div class="bg-white p-4 rounded-lg">
            <h4 class="font-bold text-gray-800 mb-2">Document Services</h4>
            <ul class="text-sm text-gray-600 space-y-1">
              <li>• Document translation</li>
              <li>• Notarization services</li>
              <li>• Apostille assistance</li>
            </ul>
          </div>
          <div class="bg-white p-4 rounded-lg">
            <h4 class="font-bold text-gray-800 mb-2">Consultation</h4>
            <ul class="text-sm text-gray-600 space-y-1">
              <li>• Visa requirement advice</li>
              <li>• Immigration consultation</li>
              <li>• Legal compliance guidance</li>
            </ul>
          </div>
          <div class="bg-white p-4 rounded-lg">
            <h4 class="font-bold text-gray-800 mb-2">Support Services</h4>
            <ul class="text-sm text-gray-600 space-y-1">
              <li>• 24/7 customer support</li>
              <li>• Status tracking</li>
              <li>• Refund guarantee</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h4 class="font-bold text-blue-800 mb-2">Contact Our Specialists</h4>
        <p class="text-blue-700 mb-4">Need help with a specific visa requirement? Our experienced team is here to assist you.</p>
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex items-center space-x-2 text-blue-700">
            <span class="font-medium">Email:</span>
            <span>specialist@visa-vietnam.org.vn</span>
          </div>
          <div class="flex items-center space-x-2 text-blue-700">
            <span class="font-medium">Phone:</span>
            <span>+84 286 682 XXX</span>
          </div>
        </div>
      </div>
    </div>
  `,
  lastUpdated: '2024-01-16T09:15:00Z',
  updatedBy: 'Admin',
  status: 'published' as const,
  tags: ['visa-services', 'extension', 'work-permit', 'emergency', 'consultation']
};

export default function OtherVisaServicePage() {
  return <PageContentRenderer pageData={pageData} />;
}
