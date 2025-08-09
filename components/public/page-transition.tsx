"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    
    // Scroll to top with smooth animation
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400); // Tăng thời gian để scroll hoàn thành

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="relative">
      {isLoading && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <div className="text-sm text-gray-600 font-medium">Loading...</div>
          </div>
        </div>
      )}
      <div className={`transition-all duration-500 ease-in-out ${isLoading ? 'opacity-0 transform translate-y-2' : 'opacity-100 transform translate-y-0'}`}>
        {children}
      </div>
    </div>
  );
}
