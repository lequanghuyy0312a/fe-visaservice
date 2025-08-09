'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Save, X, DollarSign, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { AirportServicePriceConfig, AIRPORT_SERVICE_OPTIONS, MULTI_PAX_OPTIONS, SERVICE_CONFIG_TYPES } from '@/lib/types'

// Mock time ranges data
const mockTimeRanges = [
  { id: 1, name: 'Ban ngày', time_start: '08:00:00', time_end: '17:59:59' },
  { id: 2, name: 'Ban đêm', time_start: '18:00:00', time_end: '07:59:59' }
]

interface PriceConfigFormProps {
  config?: AirportServicePriceConfig
  onSave: (data: Partial<AirportServicePriceConfig>) => void
  onCancel: () => void
}

export function PriceConfigForm({ config, onSave, onCancel }: PriceConfigFormProps) {
  const [formData, setFormData] = useState({
    option_id: 0,
    time_range_id: 0,
    multi_pax: 1,
    price: 0,
    note: '',
    type: '',
    status: 1
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (config) {
      setFormData({
        option_id: config.option_id,
        time_range_id: config.time_range_id,
        multi_pax: config.multi_pax,
        price: config.price,
        note: config.note,
        type: config.type,
        status: config.status
      })
    }
  }, [config])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.option_id) {
      newErrors.option_id = 'Service option is required'
    }

    if (!formData.time_range_id) {
      newErrors.time_range_id = 'Time range is required'
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    onSave(formData)
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price)
  }

  const selectedOption = AIRPORT_SERVICE_OPTIONS.find(opt => opt.id === formData.option_id)
  const selectedTimeRange = mockTimeRanges.find(range => range.id === formData.time_range_id)
  const selectedPaxOption = MULTI_PAX_OPTIONS.find(pax => pax.id === formData.multi_pax)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onCancel} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {config ? 'Edit Price Configuration' : 'Add New Price Configuration'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {config ? 'Update price configuration details' : 'Create a new price configuration for airport services'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configuration Details</CardTitle>
                <CardDescription>
                  Set up pricing configuration for airport services
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="option_id">Service Option *</Label>
                    <Select 
                      value={formData.option_id.toString()} 
                      onValueChange={(value) => handleInputChange('option_id', parseInt(value))}
                    >
                      <SelectTrigger className={errors.option_id ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select service option" />
                      </SelectTrigger>
                      <SelectContent>
                        {AIRPORT_SERVICE_OPTIONS.map(option => (
                          <SelectItem key={option.id} value={option.id.toString()}>
                            {option.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.option_id && (
                      <p className="text-sm text-red-500 mt-1">{errors.option_id}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="time_range_id">Time Range *</Label>
                    <Select 
                      value={formData.time_range_id.toString()} 
                      onValueChange={(value) => handleInputChange('time_range_id', parseInt(value))}
                    >
                      <SelectTrigger className={errors.time_range_id ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select time range" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockTimeRanges.map(range => (
                          <SelectItem key={range.id} value={range.id.toString()}>
                            {range.name} ({range.time_start.slice(0, 5)} - {range.time_end.slice(0, 5)})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.time_range_id && (
                      <p className="text-sm text-red-500 mt-1">{errors.time_range_id}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="multi_pax">Passenger Type *</Label>
                    <Select 
                      value={formData.multi_pax.toString()} 
                      onValueChange={(value) => handleInputChange('multi_pax', parseInt(value))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select passenger type" />
                      </SelectTrigger>
                      <SelectContent>
                        {MULTI_PAX_OPTIONS.map(pax => (
                          <SelectItem key={pax.id} value={pax.id.toString()}>
                            {pax.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="price">Price (VND) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        id="price"
                        type="number"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                        placeholder="Enter price in VND"
                        className={`pl-10 ${errors.price ? 'border-red-500' : ''}`}
                        min="0"
                        step="1000"
                      />
                    </div>
                    {errors.price && (
                      <p className="text-sm text-red-500 mt-1">{errors.price}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="type">Service Type</Label>
                  <Select 
                    value={formData.type} 
                    onValueChange={(value) => handleInputChange('type', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select service type (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICE_CONFIG_TYPES.map(type => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="note">Note</Label>
                  <Textarea
                    id="note"
                    value={formData.note}
                    onChange={(e) => handleInputChange('note', e.target.value)}
                    placeholder="Additional notes or description (optional)"
                    rows={3}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="status">Status</Label>
                    <p className="text-sm text-gray-600">
                      Enable or disable this price configuration
                    </p>
                  </div>
                  <Switch
                    id="status"
                    checked={formData.status === 1}
                    onCheckedChange={(checked) => handleInputChange('status', checked ? 1 : 0)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configuration Preview</CardTitle>
                <CardDescription>
                  Preview of the price configuration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Service Option</Label>
                    <p className="text-sm font-medium">
                      {selectedOption?.name || 'Not selected'}
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-600">Time Range</Label>
                    <p className="text-sm font-medium">
                      {selectedTimeRange?.name || 'Not selected'}
                    </p>
                    {selectedTimeRange && (
                      <p className="text-xs text-gray-500">
                        {selectedTimeRange.time_start.slice(0, 5)} - {selectedTimeRange.time_end.slice(0, 5)}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-600">Passenger Type</Label>
                    <p className="text-sm font-medium">
                      {selectedPaxOption?.name || 'Single Person'}
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-600">Price</Label>
                    <p className="text-lg font-bold text-green-600">
                      {formData.price > 0 ? formatPrice(formData.price) : 'Not set'}
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-600">Service Type</Label>
                    <p className="text-sm font-medium">
                      {formData.type || 'Standard'}
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-600">Status</Label>
                    <div className="mt-1">
                      {formData.status === 1 ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Inactive
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Price Calculator */}
            {formData.price > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="h-4 w-4" />
                    <span>Price Calculator</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Base Price:</span>
                    <span className="font-medium">{formatPrice(formData.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>For 2 people:</span>
                    <span className="font-medium">{formatPrice(formData.price * 2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>For 5 people:</span>
                    <span className="font-medium">{formatPrice(formData.price * 5)}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button type="submit" className="w-full">
                    <Save className="h-4 w-4 mr-2" />
                    {config ? 'Update Configuration' : 'Create Configuration'}
                  </Button>
                  <Button type="button" variant="outline" onClick={onCancel} className="w-full">
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}
