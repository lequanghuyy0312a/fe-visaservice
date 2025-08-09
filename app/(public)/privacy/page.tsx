import PageContentRenderer from '@/components/public/page-content-renderer';

const pageData = {
  id: 'privacy',
  title: 'Privacy Policy',
  content: `
    <div class="space-y-8">
      <div class="bg-green-50 p-6 rounded-lg border border-green-200">
        <p class="text-green-700 leading-relaxed">
          <strong>Effective Date:</strong> January 15, 2024<br>
          This Privacy Policy explains how VISA-VIETNAM.ORG.VN collects, uses, and protects your personal information when you use our visa services.
        </p>
      </div>

      <div class="space-y-6">
        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white border rounded-lg p-6">
              <h4 class="font-bold text-gray-800 mb-3">Personal Information</h4>
              <ul class="text-sm text-gray-600 space-y-2">
                <li>• Full name and contact details</li>
                <li>• Passport information and photos</li>
                <li>• Date and place of birth</li>
                <li>• Nationality and citizenship</li>
                <li>• Travel itinerary and purpose</li>
                <li>• Employment information</li>
                <li>• Emergency contact details</li>
              </ul>
            </div>
            <div class="bg-white border rounded-lg p-6">
              <h4 class="font-bold text-gray-800 mb-3">Technical Information</h4>
              <ul class="text-sm text-gray-600 space-y-2">
                <li>• IP address and browser type</li>
                <li>• Device information and OS</li>
                <li>• Website usage patterns</li>
                <li>• Cookies and tracking data</li>
                <li>• Payment transaction details</li>
                <li>• Communication records</li>
                <li>• Application timestamps</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
          <div class="space-y-4">
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 class="font-bold text-blue-800 mb-2">Primary Purposes</h4>
              <ul class="text-sm text-blue-700 space-y-1">
                <li>• Processing your visa applications</li>
                <li>• Communicating with Vietnamese immigration authorities</li>
                <li>• Providing customer support and updates</li>
                <li>• Verifying your identity and eligibility</li>
              </ul>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h4 class="font-bold text-purple-800 mb-2">Secondary Purposes</h4>
              <ul class="text-sm text-purple-700 space-y-1">
                <li>• Improving our services and website</li>
                <li>• Sending service-related notifications</li>
                <li>• Fraud prevention and security</li>
                <li>• Legal compliance and record keeping</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">3. Information Sharing</h2>
          <div class="space-y-4">
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 class="font-bold text-green-800 mb-2">Authorized Sharing</h4>
              <p class="text-sm text-green-700 mb-2">We share your information only with:</p>
              <ul class="text-sm text-green-700 space-y-1">
                <li>• Vietnamese Immigration Department</li>
                <li>• Government visa processing centers</li>
                <li>• Authorized payment processors</li>
                <li>• Legal authorities when required by law</li>
              </ul>
            </div>
            <div class="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 class="font-bold text-red-800 mb-2">We Never Share With</h4>
              <ul class="text-sm text-red-700 space-y-1">
                <li>• Third-party marketing companies</li>
                <li>• Social media platforms</li>
                <li>• Unauthorized government agencies</li>
                <li>• Commercial data brokers</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h2>
          <div class="bg-gray-50 p-6 rounded-lg">
            <h4 class="font-bold text-gray-800 mb-4">Security Measures</h4>
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <h5 class="font-semibold text-gray-700 mb-2">Technical Safeguards</h5>
                <ul class="text-sm text-gray-600 space-y-1">
                  <li>• SSL/TLS encryption for data transmission</li>
                  <li>• AES-256 encryption for stored data</li>
                  <li>• Regular security audits and updates</li>
                  <li>• Secure server infrastructure</li>
                  <li>• Multi-factor authentication</li>
                </ul>
              </div>
              <div>
                <h5 class="font-semibold text-gray-700 mb-2">Administrative Safeguards</h5>
                <ul class="text-sm text-gray-600 space-y-1">
                  <li>• Limited access to personal data</li>
                  <li>• Employee training on data protection</li>
                  <li>• Regular backup and recovery procedures</li>
                  <li>• Incident response protocols</li>
                  <li>• Third-party security assessments</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">5. Data Retention</h2>
          <div class="space-y-4">
            <div class="bg-white border rounded-lg p-6">
              <h4 class="font-bold text-gray-800 mb-3">Retention Periods</h4>
              <div class="space-y-3">
                <div class="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span class="text-sm font-medium text-gray-700">Visa application data:</span>
                  <span class="text-sm text-gray-600">5 years after completion</span>
                </div>
                <div class="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span class="text-sm font-medium text-gray-700">Payment records:</span>
                  <span class="text-sm text-gray-600">7 years for tax purposes</span>
                </div>
                <div class="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span class="text-sm font-medium text-gray-700">Communication logs:</span>
                  <span class="text-sm text-gray-600">3 years after last contact</span>
                </div>
                <div class="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span class="text-sm font-medium text-gray-700">Website analytics:</span>
                  <span class="text-sm text-gray-600">26 months maximum</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">6. Your Rights</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white border rounded-lg p-6">
              <h4 class="font-bold text-gray-800 mb-3">Data Subject Rights</h4>
              <ul class="text-sm text-gray-600 space-y-2">
                <li>• <strong>Access:</strong> Request copies of your personal data</li>
                <li>• <strong>Rectification:</strong> Correct inaccurate information</li>
                <li>• <strong>Erasure:</strong> Request deletion of your data</li>
                <li>• <strong>Portability:</strong> Transfer data to another service</li>
                <li>• <strong>Restriction:</strong> Limit how we process your data</li>
                <li>• <strong>Objection:</strong> Object to certain processing activities</li>
              </ul>
            </div>
            <div class="bg-white border rounded-lg p-6">
              <h4 class="font-bold text-gray-800 mb-3">How to Exercise Rights</h4>
              <ul class="text-sm text-gray-600 space-y-2">
                <li>• Email: privacy@visa-vietnam.org.vn</li>
                <li>• Phone: +84 286 682 XXX</li>
                <li>• Written request with ID verification</li>
                <li>• Response within 30 days</li>
                <li>• Free of charge (unless excessive)</li>
                <li>• Appeal process available</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">7. Cookies and Tracking</h2>
          <div class="space-y-4">
            <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <h4 class="font-bold text-yellow-800 mb-2">Cookie Types</h4>
              <div class="grid md:grid-cols-3 gap-4 mt-3">
                <div class="bg-white p-3 rounded border">
                  <h5 class="font-semibold text-gray-700 text-sm mb-1">Essential</h5>
                  <p class="text-xs text-gray-600">Required for website functionality</p>
                </div>
                <div class="bg-white p-3 rounded border">
                  <h5 class="font-semibold text-gray-700 text-sm mb-1">Analytics</h5>
                  <p class="text-xs text-gray-600">Help us improve our services</p>
                </div>
                <div class="bg-white p-3 rounded border">
                  <h5 class="font-semibold text-gray-700 text-sm mb-1">Marketing</h5>
                  <p class="text-xs text-gray-600">Personalized content (optional)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">8. International Transfers</h2>
          <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <p class="text-blue-700 mb-4">
              Your personal data may be transferred to and processed in countries outside your residence, including Vietnam and other countries where our service providers operate.
            </p>
            <div class="bg-white p-4 rounded border border-blue-300">
              <h4 class="font-bold text-blue-800 mb-2">Safeguards in Place</h4>
              <ul class="text-sm text-blue-700 space-y-1">
                <li>• Adequacy decisions by relevant authorities</li>
                <li>• Standard contractual clauses</li>
                <li>• Binding corporate rules</li>
                <li>• Certification schemes</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">9. Children's Privacy</h2>
          <div class="bg-red-50 p-6 rounded-lg border border-red-200">
            <h4 class="font-bold text-red-800 mb-2">Age Restrictions</h4>
            <p class="text-red-700 mb-4">
              Our services are not intended for children under 16 years of age. We do not knowingly collect personal information from children under 16.
            </p>
            <p class="text-sm text-red-700">
              If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately so we can delete such information.
            </p>
          </div>
        </section>

        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
          <div class="bg-white border rounded-lg p-6">
            <h4 class="font-bold text-gray-800 mb-4">Data Protection Officer</h4>
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <p class="text-sm text-gray-600 mb-2"><strong>Email:</strong> dpo@visa-vietnam.org.vn</p>
                <p class="text-sm text-gray-600 mb-2"><strong>Phone:</strong> +84 286 682 XXX</p>
                <p class="text-sm text-gray-600"><strong>Address:</strong> 123 Nguyen Hue Street, District 1, Ho Chi Minh City, Vietnam</p>
              </div>
              <div>
                <p class="text-sm text-gray-600 mb-2"><strong>Business Hours:</strong> Monday - Friday, 8:00 AM - 6:00 PM (GMT+7)</p>
                <p class="text-sm text-gray-600 mb-2"><strong>Response Time:</strong> Within 30 days</p>
                <p class="text-sm text-gray-600"><strong>Languages:</strong> English, Vietnamese</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="bg-green-50 p-6 rounded-lg border border-green-200">
        <h4 class="font-bold text-green-800 mb-2">Policy Updates</h4>
        <p class="text-green-700 text-sm">
          We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Effective Date" at the top. We encourage you to review this Privacy Policy periodically.
        </p>
      </div>
    </div>
  `,
  lastUpdated: '2024-01-15T17:45:00Z',
  updatedBy: 'Privacy Team',
  status: 'published' as const,
  tags: ['privacy', 'data-protection', 'gdpr', 'personal-information']
};

export default function PrivacyPage() {
  return <PageContentRenderer pageData={pageData} />;
}
