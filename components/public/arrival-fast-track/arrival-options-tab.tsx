"use client";

import { Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { serviceTypes, priorities, airports, visaStatuses } from './constants';
import { BookingData } from './types';

interface ArrivalOptionsTabProps {
  bookingData: BookingData;
  updateBookingData: (field: keyof BookingData, value: any) => void;
  updateTravelersCount: (count: number) => void;
  onNext: () => void;
}

export default function ArrivalOptionsTab({ 
  bookingData, 
  updateBookingData, 
  updateTravelersCount, 
  onNext 
}: ArrivalOptionsTabProps) {
  return (
    <Card className="shadow-lg border-0 dark:bg-gray-800 dark:border-gray-700">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
        <CardTitle className="flex items-center dark:text-white">
          <Plane className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
          Airport Fast-Track
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div>
          <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
            Type of service *
          </Label>
          <Select value={bookingData.serviceType} onValueChange={(value) => updateBookingData('serviceType', value)}>
            <SelectTrigger className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
              <SelectValue placeholder="Select service type" />
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
              {serviceTypes.map((service) => (
                <SelectItem key={service.value} value={service.value} className="dark:text-white dark:hover:bg-gray-600">
                  <div className="flex flex-col">
                    <span>{service.label}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">${service.price} USD</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
            Priority *
          </Label>
          <Select value={bookingData.priority} onValueChange={(value) => updateBookingData('priority', value)}>
            <SelectTrigger className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
              {priorities.map((priority) => (
                <SelectItem key={priority.value} value={priority.value} className="dark:text-white dark:hover:bg-gray-600">
                  {priority.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
            Meet me at *
          </Label>
          <Select value={bookingData.meetLocation} onValueChange={(value) => updateBookingData('meetLocation', value)}>
            <SelectTrigger className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
              <SelectValue placeholder="Select airport" />
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
              {airports.map((airport) => (
                <SelectItem key={airport.value} value={airport.value} className="dark:text-white dark:hover:bg-gray-600">
                  {airport.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="flightNumber" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
            Flight number *
          </Label>
          <Input
            id="flightNumber"
            value={bookingData.flightNumber}
            onChange={(e) => updateBookingData('flightNumber', e.target.value)}
            placeholder="Enter flight number"
            className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="date" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
              Date and time *
            </Label>
            <Input
              id="date"
              type="date"
              value={bookingData.date}
              onChange={(e) => updateBookingData('date', e.target.value)}
              className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
          <div>
            <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
              Hour
            </Label>
            <Select value={bookingData.time.split(':')[0]} onValueChange={(value) => updateBookingData('time', `${value}:${bookingData.time.split(':')[1] || '00'}`)}>
              <SelectTrigger className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue placeholder="Hour" />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                {Array.from({ length: 24 }, (_, i) => (
                  <SelectItem key={i} value={i.toString().padStart(2, '0')} className="dark:text-white dark:hover:bg-gray-600">
                    {i.toString().padStart(2, '0')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
              Minute
            </Label>
            <Select value={bookingData.time.split(':')[1]} onValueChange={(value) => updateBookingData('time', `${bookingData.time.split(':')[0] || '00'}:${value}`)}>
              <SelectTrigger className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue placeholder="Min" />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
                {['00', '15', '30', '45'].map((min) => (
                  <SelectItem key={min} value={min} className="dark:text-white dark:hover:bg-gray-600">
                    {min}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
            Travelers *
          </Label>
          <div className="flex items-center space-x-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => updateTravelersCount(Math.max(1, bookingData.travelers - 1))}
              disabled={bookingData.travelers <= 1}
              className="dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
            >
              -
            </Button>
            <span className="w-12 text-center font-semibold dark:text-white">{bookingData.travelers}</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => updateTravelersCount(bookingData.travelers + 1)}
              className="dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
            >
              +
            </Button>
          </div>
        </div>

        <div>
          <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
            Visa used to check in Vietnam *
          </Label>
          <Select value={bookingData.visaStatus} onValueChange={(value) => updateBookingData('visaStatus', value)}>
            <SelectTrigger className="h-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
              <SelectValue placeholder="Select visa status" />
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-700 dark:border-gray-600">
              {visaStatuses.map((status) => (
                <SelectItem key={status.value} value={status.value} className="dark:text-white dark:hover:bg-gray-600">
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <h4 className="font-bold text-gray-800 dark:text-white mb-3">CONTACT DETAILS</h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            We need your contact details to send you a confirmation email and for our staff to contact.
            Rest assured, we will never share your information with any third party.
          </p>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="contactName" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Full name *
              </Label>
              <Input
                id="contactName"
                value={bookingData.contactName}
                onChange={(e) => updateBookingData('contactName', e.target.value)}
                placeholder="Your full name"
                className="h-9 dark:bg-gray-600 dark:border-gray-500 dark:text-white dark:placeholder-gray-400"
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                  Email address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={bookingData.email}
                  onChange={(e) => updateBookingData('email', e.target.value)}
                  placeholder="Your email address"
                  className="h-9 dark:bg-gray-600 dark:border-gray-500 dark:text-white dark:placeholder-gray-400"
                />
              </div>
              <div>
                <Label htmlFor="confirmEmail" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                  Confirm email *
                </Label>
                <Input
                  id="confirmEmail"
                  type="email"
                  value={bookingData.confirmEmail}
                  onChange={(e) => updateBookingData('confirmEmail', e.target.value)}
                  placeholder="Your email address"
                  className="h-9 dark:bg-gray-600 dark:border-gray-500 dark:text-white dark:placeholder-gray-400"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Phone number *
              </Label>
              <div className="flex">
                <div className="flex items-center px-3 bg-gray-100 dark:bg-gray-600 border border-r-0 rounded-l-lg dark:border-gray-500">
                  <span className="text-sm text-gray-600 dark:text-gray-300">🇻🇳 +84</span>
                </div>
                <Input
                  id="phone"
                  value={bookingData.phone}
                  onChange={(e) => updateBookingData('phone', e.target.value)}
                  placeholder="901 555 0123"
                  className="h-9 rounded-l-none dark:bg-gray-600 dark:border-gray-500 dark:text-white dark:placeholder-gray-400"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="specialRequest" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1 block">
                Special request
              </Label>
              <Textarea
                id="specialRequest"
                value={bookingData.specialRequest}
                onChange={(e) => updateBookingData('specialRequest', e.target.value)}
                placeholder="Type of special request (optional)"
                className="min-h-[80px] resize-none dark:bg-gray-600 dark:border-gray-500 dark:text-white dark:placeholder-gray-400"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-4">
          <Button variant="outline" disabled className="dark:border-gray-600 dark:text-gray-400">
            ← Cancel
          </Button>
          <Button 
            onClick={onNext}
            className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800"
            disabled={!bookingData.serviceType || !bookingData.contactName || !bookingData.email}
          >
            NEXT STEP →
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
