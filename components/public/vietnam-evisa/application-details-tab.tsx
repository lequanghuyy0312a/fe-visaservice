"use client";

import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { PersonData } from './types';
import PersonForm from './person-form';

interface ApplicationDetailsTabProps {
  persons: PersonData[];
  onUpdatePerson: (personId: number, field: keyof PersonData, value: string) => void;
  onPrevious: () => void;
  onContinue: () => void;
}

export default function ApplicationDetailsTab({
  persons,
  onUpdatePerson,
  onPrevious,
  onContinue
}: ApplicationDetailsTabProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-2 md:mb-6">
        <p className="text-gray-600 dark:text-gray-400">Please fill in the information for each person</p>
      </div>
      
      {persons.map((person) => (
        <PersonForm
          key={person.id}
          person={person}
          onUpdate={(field, value) => onUpdatePerson(person.id, field, value)}
        />
      ))}
      
      <div className="flex justify-between pt-6">
        <Button 
          onClick={onPrevious}
          variant="outline"
          className="px-6 py-3 font-semibold rounded-lg border-2"
        >
          ← PREVIOUS STEP
        </Button>
        <Button 
          onClick={onContinue}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          NEXT
          <CheckCircle className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
