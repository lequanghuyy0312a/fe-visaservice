"use client";

export default function PublicFooter() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t dark:border-gray-700 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4 text-gray-900 dark:text-gray-100">VISA-VIETNAM.ORG.VN</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Is a commercial website for Vietnam visa on arrival, NOT website of the government. 
              Operated by Tour Vietnam.,Ltd - the leading responsible destination management company (DMC) in Vietnam for travel service quality.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/visa-fees" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Visa Fees</a></li>
              <li><a href="/visa-services" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Visa Services</a></li>
              <li><a href="/airport-services" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Airport Services</a></li>
              <li><a href="/apply-visa" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Apply Visa</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">Information</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/about-us" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</a></li>
              <li><a href="/terms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms & Conditions</a></li>
              <li><a href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">Contact Info</h4>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>WhatsApp: +84.286.682</p>
              <p>Phone: +84 286 682</p>
              <p>Email: info@visa-vietnam.org.vn</p>
            </div>
          </div>
        </div>

        {/* Copyright and Payment Methods */}
        <div className="border-t dark:border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-4 md:mb-0">
              Copyright © 2025 VISA-VIETNAM.ORG.VN ORGANIZATION. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-4">
              <img src="/paypal-logo.png" alt="PayPal" className="h-6 opacity-80 dark:opacity-60" />
              <img src="/visa-card-logo.png" alt="Visa" className="h-6 opacity-80 dark:opacity-60" />
              <img src="/mastercard-logo.png" alt="Mastercard" className="h-6 opacity-80 dark:opacity-60" />
              <img src="/american-express-logo.png" alt="American Express" className="h-6 opacity-80 dark:opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
