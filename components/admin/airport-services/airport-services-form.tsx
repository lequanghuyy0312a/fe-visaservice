'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Plus, Minus, Upload, X } from 'lucide-react'
import { AirportService, AirportServiceDetail, AirportFee, SERVICE_TYPES, SERVICE_CATEGORIES, PAX_RANGES } from '@/lib/types'

interface AirportServicesFormProps {
  service?: AirportService
  onSave: (service: Partial<AirportService>) => void
  onCancel: () => void
}

export function AirportServicesForm({ service, onSave, onCancel }: AirportServicesFormProps) {
  const [formData, setFormData] = useState<Partial<AirportService>>({
    type_of_service: '',
    airport_fee_id: 0,
    flight_number: '',
    number_of_travelers: 1,
    contact_full_name: '',
    contact_email_address: '',
    contact_phone_number: '',
    contact_special_request: '',
    flight_ticket_image: '',
    status: 1,
    details: []
  })

  const [details, setDetails] = useState<Partial<AirportServiceDetail>[]>([])
  const [availableFees, setAvailableFees] = useState<AirportFee[]>([])
  const [selectedFee, setSelectedFee] = useState<AirportFee | null>(null)

  // Mock airport fees data
  useEffect(() => {
    const mockFees: AirportFee[] = [
      {
        id: 1,
        service_type: 'Arrival Fast-Track',
        service_category: 'VIP Service',
        start_time: '06:00',
        end_time: '22:00',
        pax_range: '1-2 pax',
        fee_usd_per_pax: 35,
        status: 1
      },
      {
        id: 2,
        service_type: 'Arrival Fast-Track',
        service_category: 'Standard Service',
        start_time: '06:00',
        end_time: '22:00',
        pax_range: '3-5 pax',
        fee_usd_per_pax: 25,
        status: 1
      },
      {
        id: 3,
        service_type: 'Departure Fast-Track',
        service_category: 'VIP Service',
        start_time: '05:00',
        end_time: '23:00',
        pax_range: '1-2 pax',
        fee_usd_per_pax: 30,
        status: 1
      },
      {
        id: 4,
        service_type: 'Departure Fast-Track',
        service_category: 'Standard Service',
        start_time: '05:00',
        end_time: '23:00',
        pax_range: '3-5 pax',
        fee_usd_per_pax: 20,
        status: 1
      }
    ]
    setAvailableFees(mockFees)
  }, [])

  useEffect(() => {
    if (service) {
      setFormData(service)
      setDetails(service.details || [])
      if (service.airport_fee) {
        setSelectedFee(service.airport_fee)
      }
    }
  }, [service])

  useEffect(() => {
    // Update details array when number of travelers changes
    const newCount = formData.number_of_travelers || 1
    const currentCount = details.length

    if (newCount > currentCount) {
      // Add new detail entries
      const newDetails = [...details]
      for (let i = currentCount; i < newCount; i++) {
        newDetails.push({
          full_name: '',
          passport_img: '',
          visa_img: '',
          status: 1
        })
      }
      setDetails(newDetails)
    } else if (newCount < currentCount) {
      // Remove excess detail entries
      setDetails(details.slice(0, newCount))
    }
  }, [formData.number_of_travelers])

  useEffect(() => {
    // Filter available fees based on service type
    if (formData.type_of_service) {
      const filtered = availableFees.filter(fee => fee.service_type === formData.type_of_service)
      if (filtered.length > 0 && !selectedFee) {
        setSelectedFee(filtered[0])
        setFormData(prev => ({ ...prev, airport_fee_id: filtered[0].id }))
      }
    }
  }, [formData.type_of_service, availableFees])

  const handleInputChange = (field: keyof AirportService, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleDetailChange = (index: number, field: keyof AirportServiceDetail, value: any) => {
    const newDetails = [...details]
    newDetails[index] = { ...newDetails[index], [field]: value }
    setDetails(newDetails)
  }

  const handleFeeSelect = (feeId: string) => {
    const fee = availableFees.find(f => f.id === parseInt(feeId))
    if (fee) {
      setSelectedFee(fee)
      setFormData(prev => ({ ...prev, airport_fee_id: fee.id }))
    }
  }

  const calculateTotalFee = () => {
    if (selectedFee && formData.number_of_travelers) {
      return selectedFee.fee_usd_per_pax * formData.number_of_travelers
    }
    return 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const serviceData = {
      ...formData,
      details: details,
      airport_fee: selectedFee,
      total_fee: calculateTotalFee()
    }
    
    onSave(serviceData)
  }

  const filteredFees = availableFees.filter(fee => 
    fee.service_type === formData.type_of_service && fee.status === 1
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{service ? 'Edit Airport Service' : 'Add New Airport Service'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Service Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type_of_service">Service Type *</Label>
              <Select 
                value={formData.type_of_service} 
                onValueChange={(value) => handleInputChange('type_of_service', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select service type" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="flight_number">Flight Number *</Label>
              <Input
                id="flight_number"
                value={formData.flight_number}
                onChange={(e) => handleInputChange('flight_number', e.target.value)}
                placeholder="e.g., VN123"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="number_of_travelers">Number of Travelers *</Label>
              <Input
                id="number_of_travelers"
                type="number"
                min="1"
                max="20"
                value={formData.number_of_travelers}
                onChange={(e) => handleInputChange('number_of_travelers', parseInt(e.target.value) || 1)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="airport_fee_id">Service Package *</Label>
              <Select 
                value={formData.airport_fee_id?.toString()} 
                onValueChange={handleFeeSelect}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select service package" />
                </SelectTrigger>
                <SelectContent>
                  {filteredFees.map((fee) => (
                    <SelectItem key={fee.id} value={fee.id.toString()}>
                      {fee.service_category} - ${fee.fee_usd_per_pax}/pax ({fee.pax_range})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Fee Information */}
          {selectedFee && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <Label className="text-blue-700">Service Category</Label>
                    <p className="font-medium">{selectedFee.service_category}</p>
                  </div>
                  <div>
                    <Label className="text-blue-700">Service Hours</Label>
                    <p className="font-medium">{selectedFee.start_time} - {selectedFee.end_time}</p>
                  </div>
                  <div>
                    <Label className="text-blue-700">Total Fee</Label>
                    <p className="font-medium text-lg text-blue-800">
                      ${calculateTotalFee()} ({formData.number_of_travelers} × ${selectedFee.fee_usd_per_pax})
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Separator />

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact_full_name">Full Name *</Label>
                <Input
                  id="contact_full_name"
                  value={formData.contact_full_name}
                  onChange={(e) => handleInputChange('contact_full_name', e.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact_email_address">Email Address *</Label>
                <Input
                  id="contact_email_address"
                  type="email"
                  value={formData.contact_email_address}
                  onChange={(e) => handleInputChange('contact_email_address', e.target.value)}
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact_phone_number">Phone Number *</Label>
                <Input
                  id="contact_phone_number"
                  value={formData.contact_phone_number}
                  onChange={(e) => handleInputChange('contact_phone_number', e.target.value)}
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="flight_ticket_image">Flight Ticket Image</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="flight_ticket_image"
                    value={formData.flight_ticket_image}
                    onChange={(e) => handleInputChange('flight_ticket_image', e.target.value)}
                    placeholder="Upload or enter image URL"
                  />
                  <Button type="button" variant="outline" size="sm">
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="contact_special_request">Special Requests</Label>
                <Textarea
                  id="contact_special_request"
                  value={formData.contact_special_request}
                  onChange={(e) => handleInputChange('contact_special_request', e.target.value)}
                  placeholder="Any special requests or requirements..."
                  rows={3}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Traveler Details */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Traveler Details</h3>
              <Badge variant="outline">
                {details.length} Traveler{details.length !== 1 ? 's' : ''}
              </Badge>
            </div>

            <div className="space-y-4">
              {details.map((detail, index) => (
                <Card key={index} className="border-l-4 border-l-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Traveler {index + 1}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Full Name *</Label>
                        <Input
                          value={detail.full_name || ''}
                          onChange={(e) => handleDetailChange(index, 'full_name', e.target.value)}
                          placeholder="Enter full name"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Passport Image</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            value={detail.passport_img || ''}
                            onChange={(e) => handleDetailChange(index, 'passport_img', e.target.value)}
                            placeholder="Upload or enter image URL"
                          />
                          <Button type="button" variant="outline" size="sm">
                            <Upload className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Visa Image</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            value={detail.visa_img || ''}
                            onChange={(e) => handleDetailChange(index, 'visa_img', e.target.value)}
                            placeholder="Upload or enter image URL"
                          />
                          <Button type="button" variant="outline" size="sm">
                            <Upload className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">
              {service ? 'Update Service' : 'Create Service'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
