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
import { Plus, Trash2, Save, X, User, Users, Building, Upload } from 'lucide-react';
import { 
  NewVisa, 
  NewVisaDetail, 
  NewVisaDetailPlanToContact,
  VISA_TYPES,
  PROCESSING_TIMES,
  ENTRY_PORTS,
  RELATIONSHIPS,
  OCCUPATIONS
} from '@/lib/types';

interface NewVisaFormProps {
  application?: NewVisa | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export function NewVisaForm({ application, onSubmit, onCancel }: NewVisaFormProps) {
  const [formData, setFormData] = useState({
    number_person: 1,
    type_visa_id: 1,
    entry_date: '',
    exit_date: '',
    arrival_port: '',
    exit_through_checkpoint: '',
    processing_time_id: 1,
    contact_customer_name: '',
    contact_email: '',
    contact_phone_number: '',
    status: 'pending' as const
  });

  const [details, setDetails] = useState<Omit<NewVisaDetail, 'id' | 'new_visa_id' | 'created_at' | 'updated_at'>[]>([
    {
      passport_img: '',
      permanent_residential_address: '',
      contact_address: '',
      phone_number: '',
      full_name: '',
      current_resident_address: '',
      relationship: '',
      occupation: '',
      occupation_info: '',
      address_company_agency_school: '',
      number_company_agency_school: '',
      name_company_agency_school: '',
      plan_to_contacts: []
    }
  ]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (application) {
      setFormData({
        number_person: application.number_person,
        type_visa_id: application.type_visa_id,
        entry_date: application.entry_date,
        exit_date: application.exit_date,
        arrival_port: application.arrival_port,
        exit_through_checkpoint: application.exit_through_checkpoint,
        processing_time_id: application.processing_time_id,
        contact_customer_name: application.contact_customer_name,
        contact_email: application.contact_email,
        contact_phone_number: application.contact_phone_number,
        status: application.status || 'pending'
      });

      if (application.details && application.details.length > 0) {
        setDetails(application.details.map(detail => ({
          passport_img: detail.passport_img,
          permanent_residential_address: detail.permanent_residential_address,
          contact_address: detail.contact_address,
          phone_number: detail.phone_number,
          full_name: detail.full_name,
          current_resident_address: detail.current_resident_address,
          relationship: detail.relationship,
          occupation: detail.occupation,
          occupation_info: detail.occupation_info,
          address_company_agency_school: detail.address_company_agency_school,
          number_company_agency_school: detail.number_company_agency_school,
          name_company_agency_school: detail.name_company_agency_school,
          plan_to_contacts: detail.plan_to_contacts || []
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
        passport_img: '',
        permanent_residential_address: '',
        contact_address: '',
        phone_number: '',
        full_name: '',
        current_resident_address: '',
        relationship: '',
        occupation: '',
        occupation_info: '',
        address_company_agency_school: '',
        number_company_agency_school: '',
        name_company_agency_school: '',
        plan_to_contacts: []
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

    if (!formData.entry_date) {
      newErrors.entry_date = 'Entry date is required';
    }

    if (!formData.exit_date) {
      newErrors.exit_date = 'Exit date is required';
    }

    if (!formData.arrival_port) {
      newErrors.arrival_port = 'Arrival port is required';
    }

    // Validate details
    details.forEach((detail, index) => {
      if (!detail.full_name.trim()) {
        newErrors[`detail_full_name_${index}`] = 'Full name is required';
      }

      if (!detail.phone_number.trim()) {
        newErrors[`detail_phone_number_${index}`] = 'Phone number is required';
      }

      if (!detail.permanent_residential_address.trim()) {
        newErrors[`detail_permanent_address_${index}`] = 'Permanent address is required';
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

  const addContact = (detailIndex: number) => {
    const newDetails = [...details];
    newDetails[detailIndex] = {
      ...newDetails[detailIndex],
      plan_to_contacts: [
        ...(newDetails[detailIndex].plan_to_contacts || []),
        {
          name_hosting: '',
          phone_number: '',
          address: '',
          purpose: ''
        }
      ]
    };
    setDetails(newDetails);
  };

  const removeContact = (detailIndex: number, contactIndex: number) => {
    const newDetails = [...details];
    newDetails[detailIndex] = {
      ...newDetails[detailIndex],
      plan_to_contacts: newDetails[detailIndex].plan_to_contacts?.filter((_, i) => i !== contactIndex) || []
    };
    setDetails(newDetails);
  };

  const updateContact = (detailIndex: number, contactIndex: number, field: string, value: string) => {
    const newDetails = [...details];
    const contacts = newDetails[detailIndex].plan_to_contacts || [];
    contacts[contactIndex] = { ...contacts[contactIndex], [field]: value };
    newDetails[detailIndex] = { ...newDetails[detailIndex], plan_to_contacts: contacts };
    setDetails(newDetails);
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
              <Label htmlFor="type_visa_id">Visa Type *</Label>
              <Select
                value={formData.type_visa_id.toString()}
                onValueChange={(value) => handleInputChange('type_visa_id', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select visa type" />
                </SelectTrigger>
                <SelectContent>
                  {VISA_TYPES.map((type) => (
                    <SelectItem key={type.id} value={type.id.toString()}>
                      {type.name} - ${type.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
              <Label htmlFor="entry_date">Entry Date *</Label>
              <Input
                id="entry_date"
                type="date"
                value={formData.entry_date}
                onChange={(e) => handleInputChange('entry_date', e.target.value)}
                className={errors.entry_date ? 'border-red-500' : ''}
              />
              {errors.entry_date && (
                <p className="text-sm text-red-500 mt-1">{errors.entry_date}</p>
              )}
            </div>

            <div>
              <Label htmlFor="exit_date">Exit Date *</Label>
              <Input
                id="exit_date"
                type="date"
                value={formData.exit_date}
                onChange={(e) => handleInputChange('exit_date', e.target.value)}
                className={errors.exit_date ? 'border-red-500' : ''}
              />
              {errors.exit_date && (
                <p className="text-sm text-red-500 mt-1">{errors.exit_date}</p>
              )}
            </div>

            <div>
              <Label htmlFor="arrival_port">Arrival Port *</Label>
              <Select
                value={formData.arrival_port}
                onValueChange={(value) => handleInputChange('arrival_port', value)}
              >
                <SelectTrigger className={errors.arrival_port ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Select arrival port" />
                </SelectTrigger>
                <SelectContent>
                  {ENTRY_PORTS.map((port) => (
                    <SelectItem key={port} value={port}>
                      {port}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.arrival_port && (
                <p className="text-sm text-red-500 mt-1">{errors.arrival_port}</p>
              )}
            </div>

            <div>
              <Label htmlFor="exit_through_checkpoint">Exit Checkpoint</Label>
              <Select
                value={formData.exit_through_checkpoint}
                onValueChange={(value) => handleInputChange('exit_through_checkpoint', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select exit checkpoint" />
                </SelectTrigger>
                <SelectContent>
                  {ENTRY_PORTS.map((port) => (
                    <SelectItem key={port} value={port}>
                      {port}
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
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`full_name_${index}`}>Full Name *</Label>
                  <Input
                    id={`full_name_${index}`}
                    value={detail.full_name}
                    onChange={(e) => handleDetailChange(index, 'full_name', e.target.value)}
                    className={errors[`detail_full_name_${index}`] ? 'border-red-500' : ''}
                  />
                  {errors[`detail_full_name_${index}`] && (
                    <p className="text-sm text-red-500 mt-1">{errors[`detail_full_name_${index}`]}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor={`phone_number_${index}`}>Phone Number *</Label>
                  <Input
                    id={`phone_number_${index}`}
                    value={detail.phone_number}
                    onChange={(e) => handleDetailChange(index, 'phone_number', e.target.value)}
                    className={errors[`detail_phone_number_${index}`] ? 'border-red-500' : ''}
                  />
                  {errors[`detail_phone_number_${index}`] && (
                    <p className="text-sm text-red-500 mt-1">{errors[`detail_phone_number_${index}`]}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor={`relationship_${index}`}>Relationship</Label>
                  <Select 
                    value={detail.relationship} 
                    onValueChange={(value) => handleDetailChange(index, 'relationship', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      {RELATIONSHIPS.map((rel) => (
                        <SelectItem key={rel} value={rel}>
                          {rel}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor={`occupation_${index}`}>Occupation</Label>
                  <Select 
                    value={detail.occupation} 
                    onValueChange={(value) => handleDetailChange(index, 'occupation', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select occupation" />
                    </SelectTrigger>
                    <SelectContent>
                      {OCCUPATIONS.map((occ) => (
                        <SelectItem key={occ} value={occ}>
                          {occ}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor={`passport_img_${index}`}>Passport Image URL</Label>
                <div className="flex gap-2">
                  <Input
                    id={`passport_img_${index}`}
                    value={detail.passport_img}
                    onChange={(e) => handleDetailChange(index, 'passport_img', e.target.value)}
                    placeholder="Enter image URL"
                  />
                  <Button type="button" variant="outline" size="icon">
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor={`permanent_residential_address_${index}`}>Permanent Residential Address *</Label>
                <Textarea
                  id={`permanent_residential_address_${index}`}
                  value={detail.permanent_residential_address}
                  onChange={(e) => handleDetailChange(index, 'permanent_residential_address', e.target.value)}
                  className={errors[`detail_permanent_address_${index}`] ? 'border-red-500' : ''}
                />
                {errors[`detail_permanent_address_${index}`] && (
                  <p className="text-sm text-red-500 mt-1">{errors[`detail_permanent_address_${index}`]}</p>
                )}
              </div>

              <div>
                <Label htmlFor={`current_resident_address_${index}`}>Current Resident Address</Label>
                <Textarea
                  id={`current_resident_address_${index}`}
                  value={detail.current_resident_address}
                  onChange={(e) => handleDetailChange(index, 'current_resident_address', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`contact_address_${index}`}>Contact Address</Label>
                <Textarea
                  id={`contact_address_${index}`}
                  value={detail.contact_address}
                  onChange={(e) => handleDetailChange(index, 'contact_address', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor={`occupation_info_${index}`}>Occupation Information</Label>
                <Textarea
                  id={`occupation_info_${index}`}
                  value={detail.occupation_info}
                  onChange={(e) => handleDetailChange(index, 'occupation_info', e.target.value)}
                  placeholder="Detailed occupation information"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`name_company_agency_school_${index}`}>Company/Agency/School Name</Label>
                  <Input
                    id={`name_company_agency_school_${index}`}
                    value={detail.name_company_agency_school}
                    onChange={(e) => handleDetailChange(index, 'name_company_agency_school', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor={`number_company_agency_school_${index}`}>Company/Agency/School Phone</Label>
                  <Input
                    id={`number_company_agency_school_${index}`}
                    value={detail.number_company_agency_school}
                    onChange={(e) => handleDetailChange(index, 'number_company_agency_school', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor={`address_company_agency_school_${index}`}>Company/Agency/School Address</Label>
                <Textarea
                  id={`address_company_agency_school_${index}`}
                  value={detail.address_company_agency_school}
                  onChange={(e) => handleDetailChange(index, 'address_company_agency_school', e.target.value)}
                />
              </div>

              <Separator />

              {/* Plan to Contact */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium flex items-center gap-2">
                    <Building className="h-4 w-4" />
                    Plan to Contact in Vietnam
                  </h4>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addContact(index)}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Contact
                  </Button>
                </div>

                {detail.plan_to_contacts?.map((contact, contactIndex) => (
                  <Card key={contactIndex} className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline">Contact {contactIndex + 1}</Badge>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeContact(index, contactIndex)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Hosting Name</Label>
                        <Input
                          value={contact.name_hosting}
                          onChange={(e) => updateContact(index, contactIndex, 'name_hosting', e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>Phone Number</Label>
                        <Input
                          value={contact.phone_number}
                          onChange={(e) => updateContact(index, contactIndex, 'phone_number', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2 mt-4">
                      <Label>Address</Label>
                      <Textarea
                        value={contact.address}
                        onChange={(e) => updateContact(index, contactIndex, 'address', e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2 mt-4">
                      <Label>Purpose</Label>
                      <Textarea
                        value={contact.purpose}
                        onChange={(e) => updateContact(index, contactIndex, 'purpose', e.target.value)}
                      />
                    </div>
                  </Card>
                ))}

                {(!detail.plan_to_contacts || detail.plan_to_contacts.length === 0) && (
                  <div className="text-center py-4 text-muted-foreground border-2 border-dashed rounded-lg">
                    No contacts added yet. Click "Add Contact" to add hosting information.
                  </div>
                )}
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
