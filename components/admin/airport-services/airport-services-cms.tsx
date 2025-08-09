'use client'

import { useState } from 'react'
import { AirportServicesList } from './airport-services-list'
import { AirportServicesForm } from './airport-services-form'
import { AirportServicesPreview } from './airport-services-preview'
import { AirportService } from '@/lib/types'

export function ArrivalDepartureCMS() {
  const [currentView, setCurrentView] = useState<'list' | 'form' | 'preview'>('list')
  const [selectedService, setSelectedService] = useState<AirportService | undefined>()

  const handleAdd = () => {
    setSelectedService(undefined)
    setCurrentView('form')
  }

  const handleEdit = (service: AirportService) => {
    setSelectedService(service)
    setCurrentView('form')
  }

  const handlePreview = (service: AirportService) => {
    setSelectedService(service)
    setCurrentView('preview')
  }

  const handleDelete = (id: number) => {
    // Implement delete logic
    console.log('Delete service:', id)
    // Show confirmation dialog and delete
  }

  const handleSave = (serviceData: Partial<AirportService>) => {
    // Implement save logic
    console.log('Save service:', serviceData)
    setCurrentView('list')
  }

  const handleCancel = () => {
    setSelectedService(undefined)
    setCurrentView('list')
  }

  const handleClosePreview = () => {
    setSelectedService(undefined)
    setCurrentView('list')
  }

  return (
    <div className="space-y-6">
      {currentView === 'list' && (
        <AirportServicesList
          onAdd={handleAdd}
          onEdit={handleEdit}
          onPreview={handlePreview}
          onDelete={handleDelete}
        />
      )}

      {currentView === 'form' && (
        <AirportServicesForm
          service={selectedService}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {currentView === 'preview' && selectedService && (
        <AirportServicesPreview
          service={selectedService}
          onClose={handleClosePreview}
        />
      )}
    </div>
  )
}
