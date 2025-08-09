'use client';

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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { ExpeditePendingEvisa, ExpeditePendingEvisaDetail, PROCESSING_TIMES, ENTRY_PORTS } from '@/lib/types';

interface ExpeditePendingFormProps {
  application?: ExpeditePendingEvisa | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export function ExpeditePendingForm({ application, onSubmit, onCancel }: ExpeditePendingFormProps) {
  const [formData, setFormData] = useState({
    number_person: 1,
    entry_port: '',
    processing_time_id: 1,
    contact_customer_name: '',
    contact_email: '',
    contact_phone_number: '',
    status: 'pending' as const
  });

  const [details, setDetails] = useState<Omit<ExpeditePendingEvisaDetail, 'id' | 'expedited_pending_evisa_id' | 'created_at' | 'updated_at'>[]>([
    { evisa_code: '', email: '', birth_day: '' }
  ]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (application) {
      setFormData({
        number_person: application.number_person,
        entry_port: application.entry_port,
        processing_time_id: application.processing_time_id,
        contact_customer_name: application.contact_customer_name,
        contact_email: application.contact_email,
        contact_phone_number: application.contact_phone_number,
        status: application.status || 'pending'
      });

      if (application.details && application.details.length > 0) {
        setDetails(application.details.map(detail => ({
          evisa_code: detail.evisa_code,
          email: detail.email,
          birth_day: detail.birth_day
        })));
      }
    }
  }, [application]);

  useEffect(() => {
    // Sync number of details with number_person
    const currentCount = details.length;
    const targetCount = formData.number_person;

    if (currentCount < targetCount) {
      const newDetails = Array(targetCount - currentCount).fill(null).map(() => ({
        evisa_code: '',
        email: '',
        birth_day: ''
      }));
      setDetails([...details, ...newDetails]);
    } else if (currentCount > targetCount) {
      setDetails(details.slice(0, targetCount));
    }
  }, [formData.number_person]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.contact_customer_name.trim()) {
      newErrors.contact_customer_name = 'Contact name is required';
    }

    if (!formData.contact_email.trim()) {
      newErrors.contact_email = 'Contact email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact_email)) {
      newErrors.contact_email = 'Invalid email format';
    }

    if (!formData.contact_phone_number.trim()) {
      newErrors.contact_phone_number = 'Contact phone is required';
    }

    if (!formData.entry_port) {
      newErrors.entry_port = 'Entry port is required';
    }

    // Validate details
    details.forEach((detail, index) => {
      if (!detail.email.trim()) {
        newErrors[`detail_email_${index}`] = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(detail.email)) {
        newErrors[`detail_email_${index}`] = 'Invalid email format';
      }

      if (!detail.birth_day) {
        newErrors[`detail_birth_day_${index}`] = 'Birth date is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const submitData = {
      ...formData,
      details: details
    };

    onSubmit(submitData);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleDetailChange = (index: number, field: string, value: string) => {
    const newDetails = [...details];
    newDetails[index] = { ...newDetails[index], [field]: value };
    setDetails(newDetails);

    const errorKey = `detail_${field}_${index}`;
    if (errors[errorKey]) {
      setErrors(prev => ({ ...prev, [errorKey]: '' }));
    }
  };

  const addDetail = () => {
    setDetails([...details, { evisa_code: '', email: '', birth_day: '' }]);
    setFormData(prev => ({ ...prev, number_person: prev.number_person + 1 }));
  };

  const removeDetail = (index: number) => {
    if (details.length > 1) {
      const newDetails = details.filter((_, i) => i !== index);
      setDetails(newDetails);
      setFormData(prev => ({ ...prev, number_person: prev.number_person - 1 }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Main Application Info */}
      <Card>
        <CardHeader>
          <CardTitle>Application Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact_customer_name">Contact Person Name *</Label>
              <Input
                id="contact_customer_name"
                value={formData.contact_customer_name}
                onChange={(e) => handleInputChange('contact_customer_name', e.target.value)}
                className={errors.contact_customer_name ? 'border-red-500' : ''}
              />
              {errors.contact_customer_name && (
                <p className="text-sm text-red-500 mt-1">{errors.contact_customer_name}</p>
              )}
            </div>

            <div>
              <Label htmlFor="contact_email">Contact Email *</Label>
              <Input
                id="contact_email"
                type="email"
                value={formData.contact_email}
                onChange={(e) => handleInputChange('contact_email', e.target.value)}
                className={errors.contact_email ? 'border-red-500' : ''}
              />
              {errors.contact_email && (
                <p className="text-sm text-red-500 mt-1">{errors.contact_email}</p>
              )}
            </div>

            <div>
              <Label htmlFor="contact_phone_number">Contact Phone *</Label>
              <Input
                id="contact_phone_number"
                value={formData.contact_phone_number}
                onChange={(e) => handleInputChange('contact_phone_number', e.target.value)}
                className={errors.contact_phone_number ? 'border-red-500' : ''}
              />
              {errors.contact_phone_number && (
                <p className="text-sm text-red-500 mt-1">{errors.contact_phone_number}</p>
              )}
            </div>

            <div>
              <Label htmlFor="number_person">Number of Persons</Label>
              <Input
                id="number_person"
                type="number"
                min="1"
                max="20"
                value={formData.number_person}
                onChange={(e) => handleInputChange('number_person', parseInt(e.target.value) || 1)}
              />
            </div>

            <div>
              <Label htmlFor="entry_port">Entry Port *</Label>
              <Select
                value={formData.entry_port}
                onValueChange={(value) => handleInputChange('entry_port', value)}
              >
                <SelectTrigger className={errors.entry_port ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Select entry port" />
                </SelectTrigger>
                <SelectContent>
                  {ENTRY_PORTS.map((port) => (
                    <SelectItem key={port} value={port}>
                      {port}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.entry_port && (
                <p className="text-sm text-red-500 mt-1">{errors.entry_port}</p>
              )}
            </div>

            <div>
              <Label htmlFor="processing_time_id">Processing Time</Label>
              <Select
                value={formData.processing_time_id.toString()}
                onValueChange={(value) => handleInputChange('processing_time_id', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select processing time" />
                </SelectTrigger>
                <SelectContent>
                  {PROCESSING_TIMES.map((pt) => (
                    <SelectItem key={pt.id} value={pt.id.toString()}>
                      {pt.name} - ${pt.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleInputChange('status', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Person Details */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Person Details ({details.length})</CardTitle>
          <Badge variant="outline">
            {formData.number_person} {formData.number_person === 1 ? 'person' : 'people'}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          {details.map((detail, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Person {index + 1}</h4>
                {details.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeDetail(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor={`evisa_code_${index}`}>E-Visa Code</Label>
                  <Input
                    id={`evisa_code_${index}`}
                    value={detail.evisa_code}
                    onChange={(e) => handleDetailChange(index, 'evisa_code', e.target.value)}
                    placeholder="Optional"
                  />
                </div>

                <div>
                  <Label htmlFor={`email_${index}`}>Email *</Label>
                  <Input
                    id={`email_${index}`}
                    type="email"
                    value={detail.email}
                    onChange={(e) => handleDetailChange(index, 'email', e.target.value)}
                    className={errors[`detail_email_${index}`] ? 'border-red-500' : ''}
                  />
                  {errors[`detail_email_${index}`] && (
                    <p className="text-sm text-red-500 mt-1">{errors[`detail_email_${index}`]}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor={`birth_day_${index}`}>Birth Date *</Label>
                  <Input
                    id={`birth_day_${index}`}
                    type="date"
                    value={detail.birth_day}
                    onChange={(e) => handleDetailChange(index, 'birth_day', e.target.value)}
                    className={errors[`detail_birth_day_${index}`] ? 'border-red-500' : ''}
                  />
                  {errors[`detail_birth_day_${index}`] && (
                    <p className="text-sm text-red-500 mt-1">{errors[`detail_birth_day_${index}`]}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button type="submit">
          <Save className="h-4 w-4 mr-2" />
          {application ? 'Update Application' : 'Create Application'}
        </Button>
      </div>
    </form>
  );
}
