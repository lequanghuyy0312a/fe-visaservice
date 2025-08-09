import PageContentRenderer from '@/components/public/page-content-renderer';

const pageData = {
  id: 'terms',
  title: 'Terms & Conditions',
  content: `
    <div class="space-y-8">
      <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <p class="text-blue-700 leading-relaxed">
          <strong>Last Updated:</strong> January 15, 2024<br>
          These Terms and Conditions govern your use of our Vietnam visa services. By using our services, you agree to these terms.
        </p>
      </div>

      <div class="space-y-6">
        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">1. Service Agreement</h2>
          <div class="prose prose-gray max-w-none">
            <p>By engaging our services, you enter into a service agreement with VISA-VIETNAM.ORG.VN, operated by Tour Vietnam Ltd. Our services include:</p>
            <ul class="list-disc list-inside space-y-2 mt-4">
              <li>Vietnam e-visa application processing</li>
              <li>Visa consultation and advisory services</li>
              <li>Airport fast-track services</li>
              <li>Document verification and submission</li>
              <li>Customer support throughout the application process</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">2. Eligibility and Requirements</h2>
          <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mb-4">
            <h4 class="font-bold text-yellow-800 mb-2">Important Notice</h4>
            <p class="text-yellow-700 text-sm">Visa approval is subject to Vietnamese government regulations and is not guaranteed by our service.</p>
          </div>
          <div class="prose prose-gray max-w-none">
            <p>To use our services, you must:</p>
            <ul class="list-disc list-inside space-y-2 mt-4">
              <li>Hold a valid passport with at least 6 months validity</li>
              <li>Provide accurate and complete information</li>
              <li>Meet Vietnamese government visa requirements</li>
              <li>Pay all applicable fees before processing begins</li>
              <li>Comply with Vietnamese immigration laws</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">3. Payment Terms</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white border rounded-lg p-4">
              <h4 class="font-bold text-gray-800 mb-2">Payment Methods</h4>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Credit/Debit Cards (Visa, Mastercard)</li>
                <li>• PayPal</li>
                <li>• Bank Transfer</li>
                <li>• American Express</li>
              </ul>
            </div>
            <div class="bg-white border rounded-lg p-4">
              <h4 class="font-bold text-gray-800 mb-2">Payment Policy</h4>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• Full payment required before processing</li>
                <li>• All fees are non-refundable unless specified</li>
                <li>• Prices may change without notice</li>
                <li>• Currency: USD</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">4. Refund Policy</h2>
          <div class="space-y-4">
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 class="font-bold text-green-800 mb-2">Full Refund Conditions</h4>
              <ul class="text-sm text-green-700 space-y-1">
                <li>• Visa rejection due to our processing error</li>
                <li>• Service cancellation within 24 hours of payment</li>
                <li>• Technical issues preventing service delivery</li>
              </ul>
            </div>
            <div class="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 class="font-bold text-red-800 mb-2">No Refund Conditions</h4>
              <ul class="text-sm text-red-700 space-y-1">
                <li>• Visa rejection due to applicant's ineligibility</li>
                <li>• Incomplete or false information provided</li>
                <li>• Changes in government visa policies</li>
                <li>• Services already delivered successfully</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">5. Privacy and Data Protection</h2>
          <div class="prose prose-gray max-w-none">
            <p>We are committed to protecting your personal information:</p>
            <ul class="list-disc list-inside space-y-2 mt-4">
              <li>Personal data is collected only for visa processing purposes</li>
              <li>Information is shared only with Vietnamese immigration authorities</li>
              <li>Data is stored securely and deleted after legal retention periods</li>
              <li>We comply with international data protection standards</li>
              <li>You have the right to access and correct your personal data</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">6. Limitation of Liability</h2>
          <div class="bg-gray-50 p-6 rounded-lg">
            <div class="prose prose-gray max-w-none">
              <p class="font-semibold mb-4">Our liability is limited to the service fees paid. We are not responsible for:</p>
              <ul class="list-disc list-inside space-y-2">
                <li>Visa rejection by Vietnamese authorities</li>
                <li>Changes in government visa policies</li>
                <li>Travel delays or cancellations</li>
                <li>Consequential or indirect damages</li>
                <li>Third-party service failures</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">7. Intellectual Property</h2>
          <div class="prose prose-gray max-w-none">
            <p>All content on our website, including text, images, logos, and software, is protected by intellectual property rights. You may not:</p>
            <ul class="list-disc list-inside space-y-2 mt-4">
              <li>Copy, reproduce, or distribute our content without permission</li>
              <li>Use our trademarks or logos without authorization</li>
              <li>Reverse engineer or modify our software</li>
              <li>Create derivative works based on our content</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">8. Governing Law</h2>
          <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p class="text-blue-700">
              These Terms and Conditions are governed by the laws of Vietnam. Any disputes will be resolved through arbitration in Ho Chi Minh City, Vietnam.
            </p>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">9. Contact Information</h2>
          <div class="bg-white border rounded-lg p-6">
            <p class="text-gray-700 mb-4">For questions about these Terms and Conditions, please contact us:</p>
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <p class="font-semibold text-gray-800">Email:</p>
                <p class="text-gray-600">legal@visa-vietnam.org.vn</p>
              </div>
              <div>
                <p class="font-semibold text-gray-800">Phone:</p>
                <p class="text-gray-600">+84 286 682 XXX</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
        <h4 class="font-bold text-yellow-800 mb-2">Terms Updates</h4>
        <p class="text-yellow-700 text-sm">
          We reserve the right to update these Terms and Conditions at any time. Changes will be posted on this page with an updated revision date. Continued use of our services constitutes acceptance of any changes.
        </p>
      </div>
    </div>
  `,
  lastUpdated: '2024-01-15T16:30:00Z',
  updatedBy: 'Legal Team',
  status: 'published' as const,
  tags: ['legal', 'terms', 'conditions', 'policy']
};

export default function TermsPage() {
  return <PageContentRenderer pageData={pageData} />;
}
