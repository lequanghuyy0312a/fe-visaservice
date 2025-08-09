import PageContentRenderer from '@/components/public/page-content-renderer';

const pageData = {
  id: 'contact',
  title: 'Contact Us',
  content: `
    <div class="space-y-8">
      <div class="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg border">
        <h2 class="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
        <p class="text-gray-700 leading-relaxed">
          We're here to help you with all your Vietnam visa needs. Contact our experienced team for personalized assistance and expert guidance.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <div class="space-y-6">
          <div class="bg-white border rounded-lg p-6 shadow-sm">
            <h3 class="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
            
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Email</h4>
                  <p class="text-gray-600">info@visa-vietnam.org.vn</p>
                  <p class="text-gray-600">support@visa-vietnam.org.vn</p>
                </div>
              </div>

              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Phone</h4>
                  <p class="text-gray-600">+84 286 682 XXX</p>
                  <p class="text-gray-600">+84 286 682 YYY (Emergency)</p>
                </div>
              </div>

              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">WhatsApp</h4>
                  <p class="text-gray-600">+84 286 682 XXX</p>
                  <p class="text-gray-500 text-sm">Available 24/7</p>
                </div>
              </div>

              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Office Address</h4>
                  <p class="text-gray-600">123 Nguyen Hue Street<br>District 1, Ho Chi Minh City<br>Vietnam</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white border rounded-lg p-6 shadow-sm">
            <h3 class="text-xl font-bold text-gray-900 mb-4">Business Hours</h3>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600">Monday - Friday:</span>
                <span class="font-semibold text-gray-900">8:00 AM - 6:00 PM</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Saturday:</span>
                <span class="font-semibold text-gray-900">8:00 AM - 12:00 PM</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Sunday:</span>
                <span class="font-semibold text-gray-900">Closed</span>
              </div>
              <div class="mt-4 p-3 bg-green-50 rounded-lg">
                <p class="text-sm text-green-800"><strong>Emergency Support:</strong> Available 24/7 via WhatsApp</p>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div class="bg-white border rounded-lg p-6 shadow-sm">
            <h3 class="text-xl font-bold text-gray-900 mb-4">Send us a Message</h3>
            <form class="space-y-4">
              <div class="grid md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Enter your full name">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input type="email" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Enter your email">
                </div>
              </div>
              
              <div class="grid md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="tel" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Enter your phone number">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                  <select class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>General Inquiry</option>
                    <option>Visa Application Support</option>
                    <option>Technical Issue</option>
                    <option>Refund Request</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea rows="5" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Please describe your inquiry in detail..."></textarea>
              </div>

              <button type="submit" class="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>

          <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h4 class="font-bold text-blue-800 mb-2">Quick Response Guarantee</h4>
            <ul class="space-y-1 text-sm text-blue-700">
              <li>• Email inquiries: Response within 2 hours</li>
              <li>• WhatsApp messages: Response within 30 minutes</li>
              <li>• Emergency cases: Immediate response</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="bg-gray-50 p-6 rounded-lg">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <h4 class="font-semibold text-gray-800 mb-2">How can I track my visa application?</h4>
            <p class="text-sm text-gray-600 mb-4">You can track your application status using the reference number provided in your confirmation email.</p>
          </div>
          <div>
            <h4 class="font-semibold text-gray-800 mb-2">What if my visa application is rejected?</h4>
            <p class="text-sm text-gray-600 mb-4">We offer a full refund guarantee if your visa application is rejected due to our error.</p>
          </div>
          <div>
            <h4 class="font-semibold text-gray-800 mb-2">Can I modify my application after submission?</h4>
            <p class="text-sm text-gray-600 mb-4">Minor modifications are possible within 24 hours of submission. Contact us immediately for assistance.</p>
          </div>
          <div>
            <h4 class="font-semibold text-gray-800 mb-2">Do you provide airport pickup services?</h4>
            <p class="text-sm text-gray-600 mb-4">Yes, we offer airport pickup and fast-track services at major Vietnamese airports.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  lastUpdated: '2024-01-16T14:20:00Z',
  updatedBy: 'Admin',
  status: 'published' as const,
  tags: ['contact', 'support', 'customer-service', 'office-hours']
};

export default function ContactPage() {
  return <PageContentRenderer pageData={pageData} showMeta={false} />;
}
