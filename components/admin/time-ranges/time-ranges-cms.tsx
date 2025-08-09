'use client'

import { useState } from 'react'
import { TimeRangesList } from './time-ranges-list'
import { TimeRangesForm } from './time-ranges-form'
import { AirportServiceTimeRange } from '@/lib/types'

export function TimeRangesCMS() {
  const [currentView, setCurrentView] = useState<'list' | 'form'>('list')
  const [selectedTimeRange, setSelectedTimeRange] = useState<AirportServiceTimeRange | undefined>()

  const handleAdd = () => {
    setSelectedTimeRange(undefined)
    setCurrentView('form')
  }

  const handleEdit = (timeRange: AirportServiceTimeRange) => {
    setSelectedTimeRange(timeRange)
    setCurrentView('form')
  }

  const handleDelete = (id: number) => {
    // Implement delete logic
    console.log('Delete time range:', id)
    // Show confirmation dialog and delete
  }

  const handleSave = (timeRangeData: Partial<AirportServiceTimeRange>) => {
    // Implement save logic
    console.log('Save time range:', timeRangeData)
    setCurrentView('list')
  }

  const handleCancel = () => {
    setSelectedTimeRange(undefined)
    setCurrentView('list')
  }

  return (
    <div className="space-y-6">
      {currentView === 'list' && (
        <TimeRangesList
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {currentView === 'form' && (
        <TimeRangesForm
          timeRange={selectedTimeRange}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}
