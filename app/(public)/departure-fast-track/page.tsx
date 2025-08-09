import PageContentRenderer from '@/components/public/page-content-renderer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const pageData = {
  id: 'departure-fast-track',
  title: 'Departure Fast-Track Service',
  content: `
    <div class="space-y-6">
      <div class="bg-red-50 p-6 rounded-lg border border-red-200">
        <h2 class="text-2xl font-bold text-red-800 mb-4">Smooth Departure Experience</h2>
        <p class="text-red-700 leading-relaxed">
          Ensure a hassle-free departure from Vietnam with our Departure Fast-Track service. Skip long security and immigration queues, and enjoy priority boarding assistance.
        </p>
      </div>

      <h3 class="text-xl font-bold text-gray-900">Service Benefits</h3>
      <ul class="list-disc list-inside space-y-2 text-gray-700">
        <li>Priority check-in assistance</li>
        <li>Fast-track security screening</li>
        <li>Express immigration clearance</li>
        <li>Escort to departure gate</li>
        <li>VIP lounge access (premium service)</li>
      </ul>

      <h3 class="text-xl font-bold text-gray-900">Service Process</h3>
      <div class="grid md:grid-cols-4 gap-4">
        <div class="bg-purple-50 p-4 rounded-lg border border-purple-200 text-center">
          <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">1</div>
          <h4 class="font-bold text-purple-800 mb-1">Meet & Greet</h4>
          <p class="text-purple-700 text-xs">Airport representative meets you</p>
        </div>
        <div class="bg-purple-50 p-4 rounded-lg border border-purple-200 text-center">
          <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">2</div>
          <h4 class="font-bold text-purple-800 mb-1">Check-in</h4>
          <p class="text-purple-700 text-xs">Priority check-in assistance</p>
        </div>
        <div class="bg-purple-50 p-4 rounded-lg border border-purple-200 text-center">
          <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">3</div>
          <h4 class="font-bold text-purple-800 mb-1">Fast-Track</h4>
          <p class="text-purple-700 text-xs">Express security & immigration</p>
        </div>
        <div class="bg-purple-50 p-4 rounded-lg border border-purple-200 text-center">
          <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">4</div>
          <h4 class="font-bold text-purple-800 mb-1">Gate Escort</h4>
          <p class="text-purple-700 text-xs">Escort to departure gate</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-gray-900">Service Packages</h3>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white border-2 border-gray-200 rounded-lg p-6">
          <h4 class="font-bold text-gray-900 mb-2">Basic</h4>
          <p class="text-3xl font-bold text-blue-600 mb-4">$35</p>
          <ul class="space-y-2 text-sm text-gray-600">
            <li>✓ Fast-track security</li>
            <li>✓ Express immigration</li>
            <li>✓ Gate escort</li>
          </ul>
        </div>
        <div class="bg-white border-2 border-blue-500 rounded-lg p-6 relative">
          <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">POPULAR</div>
          <h4 class="font-bold text-gray-900 mb-2">Premium</h4>
          <p class="text-3xl font-bold text-blue-600 mb-4">$65</p>
          <ul class="space-y-2 text-sm text-gray-600">
            <li>✓ All Basic features</li>
            <li>✓ Priority check-in</li>
            <li>✓ Lounge access (2 hours)</li>
            <li>✓ Baggage assistance</li>
          </ul>
        </div>
        <div class="bg-white border-2 border-gray-200 rounded-lg p-6">
          <h4 class="font-bold text-gray-900 mb-2">VIP</h4>
          <p class="text-3xl font-bold text-red-600 mb-4">$120</p>
          <ul class="space-y-2 text-sm text-gray-600">
            <li>✓ All Premium features</li>
            <li>✓ Private car transfer</li>
            <li>✓ VIP lounge access</li>
            <li>✓ Personal assistant</li>
          </ul>
        </div>
      </div>

      <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h4 class="font-bold text-blue-800 mb-2">Booking Requirements</h4>
        <ul class="list-disc list-inside space-y-1 text-blue-700 text-sm">
          <li>Book at least 12 hours before departure</li>
          <li>Provide flight details and passenger information</li>
          <li>Valid boarding pass required</li>
          <li>Service available 24/7 at major airports</li>
        </ul>
      </div>
    </div>
  `,
  lastUpdated: '2024-01-14T15:45:00Z',
  updatedBy: 'Admin',
  status: 'published' as const,
  tags: ['airport-service', 'fast-track', 'departure', 'vip-service']
};

export default function DepartureFastTrackPage() {
  return (
    <div>
      <PageContentRenderer pageData={pageData} />
      
      {/* Book Now Section */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="text-center p-6 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border border-red-200">
          <h3 className="text-xl font-bold text-red-800 mb-4">Ready to Book Your Departure Service?</h3>
          <p className="text-red-700 mb-6">Ensure a smooth departure experience with our professional fast-track service.</p>
          <Link href="/departure-fast-track/book">
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-lg">
              BOOK NOW
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
