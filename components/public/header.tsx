"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Menu, X, Clock, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import { useTheme } from '@/lib/theme';

export default function PublicHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navigationItems = [
    { label: 'HOME', href: '/' },
    { label: 'VISA FEES', href: '/visa-fees' },
    { 
      label: 'VISA SERVICES', 
      href: '/visa-services', 
      hasDropdown: true,
      dropdownItems: [
        { label: 'Vietnam E-Visa', href: '/vietnam-e-visa' },
        { label: 'Expedite Pending E-Visa', href: '/expedite-pending' },
        { label: 'Other Visa Service', href: '/other-visa-service' }
      ]
    },
    { 
      label: 'AIRPORT SERVICES', 
      href: '/airport-services', 
      hasDropdown: true,
      dropdownItems: [
        { label: 'Arrival Fast-Track', href: '/arrival-fast-track' },
        { label: 'Departure Fast-Track', href: '/departure-fast-track' }
      ]
    },
    { 
      label: 'INFORMATION', 
      href: '/information',
      hasDropdown: true,
      dropdownItems: [
        { label: 'Vietnam Visa News', href: '/news' },
        { label: 'Questions & Answers', href: '/qa' }
      ]
    },
    { 
      label: 'ABOUT US', 
      href: '/about-us', 
      hasDropdown: true,
      dropdownItems: [
        { label: 'Contact', href: '/contact' },
        { label: 'Terms & Conditions', href: '/terms' },
        { label: 'Privacy Policy', href: '/privacy' }
      ]
    },
    { label: 'APPLY VISA', href: '/vietnam-e-visa' },
  ];

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 transition-colors duration-200">
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 py-2 px-4 border-b dark:border-gray-600 transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs">
          <div className="flex items-center space-x-6 mb-1 sm:mb-0">
            <div className="flex items-center space-x-1 text-green-700 dark:text-green-400">
              <MessageCircle className="h-3 w-3" />
              <span className="font-medium">WhatsApp: +84.286.682</span>
            </div>
            <div className="flex items-center space-x-1 text-red-600 dark:text-red-400">
              <Phone className="h-3 w-3" />
              <span className="font-medium">Hotline: +84 286 682</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
            <Clock className="h-3 w-3" />
            <span>Vietnam Time (UTC+07:00) | 09:05 PM Wednesday, 16 Jul 2024</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white px-3 py-2 rounded-lg font-bold text-lg shadow-lg">
                VISA-VN
              </div>
              <div className="hidden sm:block">
                <div className="text-base font-bold text-gray-800 dark:text-gray-100">Vietnam Visa Services</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Most Trusted Visa Consultant</div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div key={item.label} className="relative">
                {item.hasDropdown ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="ghost" 
                        className="flex items-center space-x-1 font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 px-3 py-2 rounded-lg transition-all duration-200 text-sm"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-48 shadow-lg border-0 bg-white dark:bg-gray-800 dark:border-gray-600">
                      {item.dropdownItems?.map((dropdownItem) => (
                        <DropdownMenuItem asChild key={dropdownItem.label}>
                          <Link
                            href={dropdownItem.href}
                            className="w-full hover:bg-blue-50 dark:hover:bg-gray-700 dark:text-gray-200 text-sm px-2 py-1.5 rounded-md transition-colors block"
                          >
                            {dropdownItem.label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    href={item.href}
                    className="font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 px-3 py-2 rounded-lg transition-all duration-200 text-sm"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="ml-2 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </nav>

          {/* Mobile Menu Button and Theme Toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-gray-700 dark:text-gray-200"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-3 pb-3 border-t dark:border-gray-600 pt-3 bg-gray-50 dark:bg-gray-800 rounded-lg mobile-menu">
            <div className="flex flex-col space-y-1">
              {navigationItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors font-medium text-sm block"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.hasDropdown && (
                    <div className="ml-4 space-y-1">
                      {item.dropdownItems?.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.label}
                          href={dropdownItem.href}
                          className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors text-sm block"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
