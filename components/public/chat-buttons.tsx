"use client";

import { MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ChatButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-40">
      {/* WhatsApp Button */}
      <Button
        size="lg"
        className="bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        onClick={() => window.open('https://wa.me/84286682', '_blank')}
      >
        <MessageCircle className="h-5 w-5 mr-2" />
        WhatsApp
      </Button>

      {/* Phone Button */}
      <Button
        size="lg"
        className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        onClick={() => window.open('tel:+84286682', '_self')}
      >
        <Phone className="h-5 w-5 mr-2" />
        Call Now
      </Button>
    </div>
  );
}
