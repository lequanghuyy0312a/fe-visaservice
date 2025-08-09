'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Save, Clock, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AirportServiceTimeRange } from '@/lib/types'

interface TimeRangesFormProps {
  timeRange?: AirportServiceTimeRange
  onSave: (data: Partial<AirportServiceTimeRange>) => void
  onCancel: () => void
}

export function TimeRangesForm({ timeRange, onSave, onCancel }: TimeRangesFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    time_start: '',
    time_end: '',
    status: 1
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isOvernight, setIsOvernight] = useState(false)

  useEffect(() => {
    if (timeRange) {
      setFormData({
        name: timeRange.name,
        time_start: timeRange.time_start.slice(0, 5), // Remove seconds
        time_end: timeRange.time_end.slice(0, 5), // Remove seconds
        status: timeRange.status
      })
    }
  }, [timeRange])

  useEffect(() => {
    if (formData.time_start && formData.time_end) {
      setIsOvernight(formData.time_start > formData.time_end)
    }
  }, [formData.time_start, formData.time_end])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.time_start) {
      newErrors.time_start = 'Start time is required'
    }

    if (!formData.time_end) {
      newErrors.time_end = 'End time is required'
    }

    if (formData.time_start && formData.time_end && formData.time_start === formData.time_end) {
      newErrors.time_end = 'End time must be different from start time'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const submitData = {
      ...formData,
      time_start: formData.time_start + ':00', // Add seconds back
      time_end: formData.time_end + ':00' // Add seconds back
    }

    onSave(submitData)
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const getDurationText = () => {
    if (!formData.time_start || !formData.time_end) return ''
    
    if (isOvernight) {
      return 'Overnight schedule (crosses midnight)'
    } else {
      return 'Same day schedule'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onCancel} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {timeRange ? 'Edit Time Range' : 'Add New Time Range'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {timeRange ? 'Update time range information' : 'Create a new time range for airport services'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Time Range Information</CardTitle>
              <CardDescription>
                Enter the details for the time range
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g., Ban ngày, Ban đêm"
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-600">{errors.name}</p>
                  )}
                </div>

                {/* Time Range */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="time_start">Start Time *</Label>
                    <Input
                      id="time_start"
                      type="time"
                      value={formData.time_start}
                      onChange={(e) => handleInputChange('time_start', e.target.value)}
                      className={errors.time_start ? 'border-red-500' : ''}
                    />
                    {errors.time_start && (
                      <p className="text-sm text-red-600">{errors.time_start}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time_end">End Time *</Label>
                    <Input
                      id="time_end"
                      type="time"
                      value={formData.time_end}
                      onChange={(e) => handleInputChange('time_end', e.target.value)}
                      className={errors.time_end ? 'border-red-500' : ''}
                    />
                    {errors.time_end && (
                      <p className="text-sm text-red-600">{errors.time_end}</p>
                    )}
                  </div>
                </div>

                {/* Duration Info */}
                {formData.time_start && formData.time_end && (
                  <Alert>
                    <Clock className="h-4 w-4" />
                    <AlertDescription>
                      {getDurationText()}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Status */}
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status.toString()}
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

                {/* Actions */}
                <div className="flex gap-4 pt-4">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                    <Save className="h-4 w-4 mr-2" />
                    {timeRange ? 'Update' : 'Create'} Time Range
                  </Button>
                  <Button type="button" variant="outline" onClick={onCancel}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                Preview of the time range
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Name</Label>
                  <p className="text-sm font-medium">
                    {formData.name || 'Enter name...'}
                  </p>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-600">Time Range</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="font-mono">
                      {formData.time_start || '--:--'}
                    </Badge>
                    <span className="text-gray-400">to</span>
                    <Badge variant="outline" className="font-mono">
                      {formData.time_end || '--:--'}
                    </Badge>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-600">Duration Type</Label>
                  <p className="text-sm">
                    {formData.time_start && formData.time_end ? (
                      <span className={isOvernight ? 'text-orange-600' : 'text-green-600'}>
                        {isOvernight ? 'Overnight' : 'Same day'}
                      </span>
                    ) : (
                      'Set times to see duration'
                    )}
                  </p>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-600">Status</Label>
                  <div className="mt-1">
                    {formData.status === 1 ? (
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        Inactive
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {isOvernight && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    This is an overnight schedule that crosses midnight.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
