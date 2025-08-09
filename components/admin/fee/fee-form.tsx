"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { VisaServicePrice, VISA_TYPE_OPTIONS, PROCESSING_TIME_OPTIONS } from '@/lib/types';

interface FeeFormProps {
  fee?: VisaServicePrice | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (fee: Partial<VisaServicePrice>) => void;
}

export default function FeeForm({ fee, isOpen, onClose, onSave }: FeeFormProps) {
  const [formData, setFormData] = useState<Partial<VisaServicePrice>>({
    visa_type: 1,
    processing_time_option: '1',
    service_fee_usd: 0,
    government_fee_usd: 0,
    note: '',
    status: 1
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (fee) {
      setFormData({
        id: fee.id,
        visa_type: fee.visa_type,
        processing_time_option: fee.processing_time_option,
        service_fee_usd: fee.service_fee_usd,
        government_fee_usd: fee.government_fee_usd,
        note: fee.note,
        status: fee.status
      });
    } else {
      setFormData({
        visa_type: 1,
        processing_time_option: '1',
        service_fee_usd: 0,
        government_fee_usd: 0,
        note: '',
        status: 1
      });
    }
    setErrors({});
  }, [fee, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.visa_type) {
      newErrors.visa_type = 'Visa type is required';
    }

    if (!formData.processing_time_option) {
      newErrors.processing_time_option = 'Processing time option is required';
    }

    if (!formData.service_fee_usd || formData.service_fee_usd < 0) {
      newErrors.service_fee_usd = 'Service fee must be a positive number';
    }

    if (!formData.government_fee_usd || formData.government_fee_usd < 0) {
      newErrors.government_fee_usd = 'Government fee must be a positive number';
    }

    if (formData.note && formData.note.length > 250) {
      newErrors.note = 'Note must be less than 250 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave(formData);
      onClose();
    }
  };

  const handleInputChange = (field: keyof VisaServicePrice, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const getVisaTypeName = (visaType: number) => {
    const type = VISA_TYPE_OPTIONS.find(t => t.id === visaType);
    return type ? type.name : `Type ${visaType}`;
  };

  const getProcessingTimeName = (option: string) => {
    const time = PROCESSING_TIME_OPTIONS.find(t => t.code === option);
    return time ? time.name : option;
  };

  const totalFee = (formData.service_fee_usd || 0) + (formData.government_fee_usd || 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {fee ? 'Edit Fee' : 'Add New Fee'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Preview Card */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardHeader>
              <CardTitle className="text-lg">Fee Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Visa Type</Label>
                  <p className="font-semibold">{getVisaTypeName(formData.visa_type || 1)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Processing Time</Label>
                  <p className="font-semibold">{getProcessingTimeName(formData.processing_time_option || '1')}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Service Fee</Label>
                  <p className="font-semibold text-blue-600">${(formData.service_fee_usd || 0).toFixed(2)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Government Fee</Label>
                  <p className="font-semibold text-green-600">${(formData.government_fee_usd || 0).toFixed(2)}</p>
                </div>
                <div className="md:col-span-2">
                  <Label className="text-sm font-medium text-gray-600">Total Fee</Label>
                  <p className="text-xl font-bold text-purple-600">${totalFee.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="visa_type">Visa Type *</Label>
              <Select
                value={formData.visa_type?.toString()}
                onValueChange={(value) => handleInputChange('visa_type', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select visa type" />
                </SelectTrigger>
                <SelectContent>
                  {VISA_TYPE_OPTIONS.map((type) => (
                    <SelectItem key={type.id} value={type.id.toString()}>
                      {type.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.visa_type && (
                <p className="text-sm text-red-600">{errors.visa_type}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="processing_time_option">Processing Time *</Label>
              <Select
                value={formData.processing_time_option}
                onValueChange={(value) => handleInputChange('processing_time_option', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select processing time" />
                </SelectTrigger>
                <SelectContent>
                  {PROCESSING_TIME_OPTIONS.map((time) => (
                    <SelectItem key={time.id} value={time.code}>
                      {time.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.processing_time_option && (
                <p className="text-sm text-red-600">{errors.processing_time_option}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="service_fee_usd">Service Fee (USD) *</Label>
              <Input
                id="service_fee_usd"
                type="number"
                step="0.01"
                min="0"
                value={formData.service_fee_usd || ''}
                onChange={(e) => handleInputChange('service_fee_usd', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
              {errors.service_fee_usd && (
                <p className="text-sm text-red-600">{errors.service_fee_usd}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="government_fee_usd">Government Fee (USD) *</Label>
              <Input
                id="government_fee_usd"
                type="number"
                step="0.01"
                min="0"
                value={formData.government_fee_usd || ''}
                onChange={(e) => handleInputChange('government_fee_usd', parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
              {errors.government_fee_usd && (
                <p className="text-sm text-red-600">{errors.government_fee_usd}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status?.toString()}
                onValueChange={(value) => handleInputChange('status', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Active</SelectItem>
                  <SelectItem value="0">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="note">Note</Label>
              <Textarea
                id="note"
                value={formData.note || ''}
                onChange={(e) => handleInputChange('note', e.target.value)}
                placeholder="Enter any additional notes..."
                rows={3}
                maxLength={250}
              />
              <div className="text-sm text-gray-500 text-right">
                {(formData.note || '').length}/250 characters
              </div>
              {errors.note && (
                <p className="text-sm text-red-600">{errors.note}</p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {fee ? 'Update Fee' : 'Create Fee'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
