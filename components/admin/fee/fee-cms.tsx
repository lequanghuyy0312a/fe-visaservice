"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingUp, Package, Activity } from 'lucide-react';
import { VisaServicePrice } from '@/lib/types';
import FeeList from './fee-list';
import FeeForm from './fee-form';

export default function FeeCMS() {
  const [fees, setFees] = useState<VisaServicePrice[]>([]);
  
  const [selectedFee, setSelectedFee] = useState<VisaServicePrice | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data - replace with actual API calls
  useEffect(() => {
    loadFees();
  }, []);

  const loadFees = async () => {
    setIsLoading(true);
    try {
      // Mock data based on the sample data provided
      const mockFees: VisaServicePrice[] = [
        {
          id: 1,
          visa_type: 1,
          processing_time_option: '1',
          service_fee_usd: 25.00,
          government_fee_usd: 25.00,
          note: 'Normal 4-5 working days',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        },
        {
          id: 2,
          visa_type: 1,
          processing_time_option: '2',
          service_fee_usd: 40.00,
          government_fee_usd: 25.00,
          note: 'Urgent 2 working days',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        },
        {
          id: 3,
          visa_type: 1,
          processing_time_option: '3',
          service_fee_usd: 80.00,
          government_fee_usd: 25.00,
          note: 'Super Urgent 1 working day',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        },
        {
          id: 4,
          visa_type: 1,
          processing_time_option: '4',
          service_fee_usd: 150.00,
          government_fee_usd: 25.00,
          note: 'Emergency 1 hour',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        },
        {
          id: 5,
          visa_type: 2,
          processing_time_option: '1',
          service_fee_usd: 25.00,
          government_fee_usd: 50.00,
          note: 'Normal 4-5 working days',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        },
        {
          id: 6,
          visa_type: 2,
          processing_time_option: '2',
          service_fee_usd: 40.00,
          government_fee_usd: 50.00,
          note: 'Urgent 2 working days',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        },
        {
          id: 7,
          visa_type: 2,
          processing_time_option: '3',
          service_fee_usd: 80.00,
          government_fee_usd: 50.00,
          note: 'Super Urgent 1 working day',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        },
        {
          id: 8,
          visa_type: 2,
          processing_time_option: '4',
          service_fee_usd: 150.00,
          government_fee_usd: 50.00,
          note: 'Emergency 1 hour',
          created_at: '2025-08-05T22:53:04Z',
          updated_at: '2025-08-05T22:53:04Z',
          status: 1
        }
      ];

      setFees(mockFees);
      
      
    } catch (error) {
      console.error('Error loading fees:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = () => {
    setSelectedFee(null);
    setIsFormOpen(true);
  };

  const handleEdit = (fee: VisaServicePrice) => {
    setSelectedFee(fee);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this fee?')) {
      try {
        // Mock delete - replace with actual API call
        setFees(prev => prev.filter(f => f.id !== id));
        console.log('Deleting fee:', id);
      } catch (error) {
        console.error('Error deleting fee:', error);
      }
    }
  };

  const handleView = (fee: VisaServicePrice) => {
    setSelectedFee(fee);
    // Could open a view-only modal here
    console.log('Viewing fee:', fee);
  };

  const handleSave = async (feeData: Partial<VisaServicePrice>) => {
    try {
      if (feeData.id) {
        // Update existing fee
        setFees(prev => prev.map(f => 
          f.id === feeData.id 
            ? { ...f, ...feeData, updated_at: new Date().toISOString() }
            : f
        ));
      } else {
        // Create new fee
        const newFee: VisaServicePrice = {
          ...feeData,
          id: Math.max(...fees.map(f => f.id)) + 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        } as VisaServicePrice;
        setFees(prev => [...prev, newFee]);
      }
      loadFees();
    } catch (error) {
      console.error('Error saving fee:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Fee List */}
      <FeeList
        fees={fees}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      {/* Fee Form Modal */}
      <FeeForm
        fee={selectedFee}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedFee(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}
