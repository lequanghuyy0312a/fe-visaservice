'use client'

import { useState } from 'react'
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AirportServiceTimeRange } from '@/lib/types'

// Mock data based on the provided sample
const mockTimeRanges: AirportServiceTimeRange[] = [
  {
    id: 1,
    name: 'Ban ngày',
    time_start: '08:00:00',
    time_end: '17:59:59',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1
  },
  {
    id: 2,
    name: 'Ban đêm',
    time_start: '18:00:00',
    time_end: '07:59:59',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1
  }
]

interface TimeRangesListProps {
  onAdd: () => void
  onEdit: (timeRange: AirportServiceTimeRange) => void
  onDelete: (id: number) => void
}

export function TimeRangesList({ onAdd, onEdit, onDelete }: TimeRangesListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [timeRanges] = useState<AirportServiceTimeRange[]>(mockTimeRanges)

  const filteredTimeRanges = timeRanges.filter(range => {
    const matchesSearch = range.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && range.status === 1) ||
      (statusFilter === 'inactive' && range.status === 0)
    
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: number) => {
    return status === 1 ? (
      <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-200">
        Active
      </Badge>
    ) : (
      <Badge variant="secondary" className="bg-red-100 text-red-800 hover:bg-red-200">
        Inactive
      </Badge>
    )
  }

  const getDurationBadge = (timeStart: string, timeEnd: string) => {
    const start = timeStart.slice(0, 5)
    const end = timeEnd.slice(0, 5)
    
    // Check if it's overnight (end time is earlier than start time)
    const isOvernight = timeEnd < timeStart
    
    return isOvernight ? (
      <Badge variant="outline" className="bg-purple-50 text-purple-700">
        Overnight
      </Badge>
    ) : (
      <Badge variant="outline" className="bg-blue-50 text-blue-700">
        Same day
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Main Card */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Time Ranges ({filteredTimeRanges.length})</CardTitle>
              <CardDescription>
                Manage time ranges for airport services
              </CardDescription>
            </div>
            <Button onClick={onAdd} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Time Range
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Time Ranges Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Time Start</TableHead>
                  <TableHead>Time End</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTimeRanges.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      No time ranges found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTimeRanges.map((range) => (
                    <TableRow key={range.id}>
                      <TableCell className="font-medium">#{range.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{range.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          {range.time_start.slice(0, 5)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-red-50 text-red-700">
                          {range.time_end.slice(0, 5)}
                        </Badge>
                      </TableCell>
                      <TableCell>{getDurationBadge(range.time_start, range.time_end)}</TableCell>
                      <TableCell>{getStatusBadge(range.status)}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(range.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onEdit(range)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => onDelete(range.id)}
                              className="text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
