import PageContentRenderer from '@/components/public/page-content-renderer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const pageData = {
  id: 'arrival-fast-track',
  title: 'Arrival Fast-Track Service',
  content: `
    <div class="space-y-6">
      <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h2 class="text-2xl font-bold text-blue-800 mb-4">Skip the Queue, Start Your Journey</h2>
        <p class="text-blue-700 leading-relaxed">
          Avoid long immigration and customs queues at Vietnam airports with our professional Arrival Fast-Track service. 
          Our dedicated staff will meet you at the aircraft and escort you through all arrival procedures.
        </p>
      </div>

      <h3 class="text-xl font-bold text-gray-900">Service Benefits</h3>
      <ul class="list-disc list-inside space-y-2 text-gray-700">
        <li>Meet & greet at aircraft door</li>
        <li>Fast-track immigration clearance</li>
        <li>Priority baggage collection</li>
        <li>Express customs clearance</li>
        <li>Escort to arrival hall</li>
        <li>VIP lounge access (premium service)</li>
      </ul>

      <h3 class="text-xl font-bold text-gray-900">Service Process</h3>
      <div class="grid md:grid-cols-4 gap-4">
        <div class="bg-blue-50 p-4 rounded-lg border border-blue-200 text-center">
          <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">1</div>
          <h4 class="font-bold text-blue-800 mb-1">Aircraft Meet</h4>
          <p class="text-blue-700 text-xs">Staff meets you at aircraft door</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-lg border border-blue-200 text-center">
          <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">2</div>
          <h4 class="font-bold text-blue-800 mb-1">Immigration</h4>
          <p class="text-blue-700 text-xs">Fast-track immigration process</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-lg border border-blue-200 text-center">
          <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">3</div>
          <h4 class="font-bold text-blue-800 mb-1">Baggage</h4>
          <p class="text-blue-700 text-xs">Priority baggage collection</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-lg border border-blue-200 text-center">
          <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">4</div>
          <h4 class="font-bold text-blue-800 mb-1">Customs</h4>
          <p class="text-blue-700 text-xs">Express customs clearance</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-gray-900">Service Packages</h3>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white border-2 border-gray-200 rounded-lg p-6">
          <h4 class="font-bold text-gray-900 mb-2">Standard Fast-Track</h4>
          <p class="text-3xl font-bold text-blue-600 mb-4">$45</p>
          <ul class="space-y-2 text-sm text-gray-600">
            <li>✓ Meet & greet service</li>
            <li>✓ Fast-track immigration</li>
            <li>✓ Priority baggage assistance</li>
            <li>✓ Express customs clearance</li>
            <li>✓ Escort to arrival hall</li>
          </ul>
        </div>
        <div class="bg-white border-2 border-blue-500 rounded-lg p-6 relative">
          <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">PREMIUM</div>
          <h4 class="font-bold text-gray-900 mb-2">VIP Fast-Track</h4>
          <p class="text-3xl font-bold text-blue-600 mb-4">$85</p>
          <ul class="space-y-2 text-sm text-gray-600">
            <li>✓ All Standard features</li>
            <li>✓ VIP lounge access</li>
            <li>✓ Private car transfer to city</li>
            <li>✓ Personal assistant</li>
            <li>✓ Refreshments included</li>
          </ul>
        </div>
      </div>

      <div class="bg-green-50 p-6 rounded-lg border border-green-200">
        <h4 class="font-bold text-green-800 mb-2">Booking Requirements</h4>
        <ul class="list-disc list-inside space-y-1 text-green-700 text-sm">
          <li>Book at least 24 hours before arrival</li>
          <li>Provide flight details and passenger information</li>
          <li>Valid visa or visa exemption required</li>
          <li>Service available at all major Vietnam airports</li>
        </ul>
      </div>
    </div>
  `,
  lastUpdated: '2024-01-14T15:30:00Z',
  updatedBy: 'Admin',
  status: 'published' as const,
  tags: ['airport-service', 'fast-track', 'arrival', 'immigration']
};

export default function ArrivalFastTrackPage() {
  return (
    <div>
      <PageContentRenderer pageData={pageData} />
      
      {/* Book Now Section */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <h3 className="text-xl font-bold text-blue-800 mb-4">Ready to Book Your Arrival Service?</h3>
          <p className="text-blue-700 mb-6">Skip the queues and start your Vietnam journey smoothly with our professional fast-track service.</p>
          <Link href="/arrival-fast-track/book">
            <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-lg">
              BOOK NOW
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
