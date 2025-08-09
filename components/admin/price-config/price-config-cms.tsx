'use client'

import { useState } from 'react'
import { PriceConfigList } from './price-config-list'
import { PriceConfigForm } from './price-config-form'
import { AirportServicePriceConfig } from '@/lib/types'

export function PriceConfigCMS() {
  const [currentView, setCurrentView] = useState<'list' | 'form'>('list')
  const [selectedConfig, setSelectedConfig] = useState<AirportServicePriceConfig | undefined>()

  const handleAdd = () => {
    setSelectedConfig(undefined)
    setCurrentView('form')
  }

  const handleEdit = (config: AirportServicePriceConfig) => {
    setSelectedConfig(config)
    setCurrentView('form')
  }

  const handleDelete = (id: number) => {
    // Implement delete logic
    console.log('Delete price config:', id)
    // Show confirmation dialog and delete
  }

  const handleSave = (configData: Partial<AirportServicePriceConfig>) => {
    // Implement save logic
    console.log('Save price config:', configData)
    setCurrentView('list')
  }

  const handleCancel = () => {
    setSelectedConfig(undefined)
    setCurrentView('list')
  }

  return (
    <div className="space-y-6">
      {currentView === 'list' && (
        <PriceConfigList
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {currentView === 'form' && (
        <PriceConfigForm
          config={selectedConfig}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}
