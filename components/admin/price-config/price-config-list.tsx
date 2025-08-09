'use client'

import { useState } from 'react'
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AirportServicePriceConfig, AIRPORT_SERVICE_OPTIONS, MULTI_PAX_OPTIONS } from '@/lib/types'

// Mock data based on the provided sample
const mockPriceConfigs: AirportServicePriceConfig[] = [
  {
    id: 13,
    option_id: 1,
    time_range_id: 1,
    multi_pax: 1,
    price: 150000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Arrival Fast-Track',
    time_range: { id: 1, name: 'Ban ngày', time_start: '08:00:00', time_end: '17:59:59', created_at: '', updated_at: '', status: 1 }
  },
  {
    id: 14,
    option_id: 1,
    time_range_id: 1,
    multi_pax: 2,
    price: 200000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Arrival Fast-Track',
    time_range: { id: 1, name: 'Ban ngày', time_start: '08:00:00', time_end: '17:59:59', created_at: '', updated_at: '', status: 1 }
  },
  {
    id: 15,
    option_id: 1,
    time_range_id: 2,
    multi_pax: 1,
    price: 180000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Arrival Fast-Track',
    time_range: { id: 2, name: 'Ban đêm', time_start: '18:00:00', time_end: '07:59:59', created_at: '', updated_at: '', status: 1 }
  },
  {
    id: 16,
    option_id: 1,
    time_range_id: 2,
    multi_pax: 2,
    price: 230000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Arrival Fast-Track',
    time_range: { id: 2, name: 'Ban đêm', time_start: '18:00:00', time_end: '07:59:59', created_at: '', updated_at: '', status: 1 }
  },
  {
    id: 17,
    option_id: 2,
    time_range_id: 1,
    multi_pax: 1,
    price: 300000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Departure Fast-Track',
    time_range: { id: 1, name: 'Ban ngày', time_start: '08:00:00', time_end: '17:59:59', created_at: '', updated_at: '', status: 1 }
  },
  {
    id: 18,
    option_id: 2,
    time_range_id: 1,
    multi_pax: 2,
    price: 400000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Departure Fast-Track',
    time_range: { id: 1, name: 'Ban ngày', time_start: '08:00:00', time_end: '17:59:59', created_at: '', updated_at: '', status: 1 }
  },
  {
    id: 19,
    option_id: 2,
    time_range_id: 2,
    multi_pax: 1,
    price: 350000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Departure Fast-Track',
    time_range: { id: 2, name: 'Ban đêm', time_start: '18:00:00', time_end: '07:59:59', created_at: '', updated_at: '', status: 1 }
  },
  {
    id: 20,
    option_id: 2,
    time_range_id: 2,
    multi_pax: 2,
    price: 450000.00,
    note: '',
    type: '',
    created_at: '2025-08-05 21:51:55',
    updated_at: '2025-08-05 21:51:55',
    status: 1,
    option_name: 'Departure Fast-Track',
    time_range: { id: 2, name: 'Ban đêm', time_start: '18:00:00', time_end: '07:59:59', created_at: '', updated_at: '', status: 1 }
  }
]

interface PriceConfigListProps {
  onAdd: () => void
  onEdit: (config: AirportServicePriceConfig) => void
  onDelete: (id: number) => void
}

export function PriceConfigList({ onAdd, onEdit, onDelete }: PriceConfigListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [optionFilter, setOptionFilter] = useState<string>('all')
  const [paxFilter, setPaxFilter] = useState<string>('all')
  const [priceConfigs] = useState<AirportServicePriceConfig[]>(mockPriceConfigs)

  const filteredConfigs = priceConfigs.filter(config => {
    const matchesSearch = config.option_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      config.time_range?.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesOption = optionFilter === 'all' || config.option_id.toString() === optionFilter
    const matchesPax = paxFilter === 'all' || config.multi_pax.toString() === paxFilter
    
    return matchesSearch && matchesOption && matchesPax
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price)
  }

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

  const getPaxBadge = (multiPax: number) => {
    return multiPax === 1 ? (
      <Badge variant="outline" className="bg-blue-50 text-blue-700">
        Single
      </Badge>
    ) : (
      <Badge variant="outline" className="bg-purple-50 text-purple-700">
        Multiple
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
              <CardTitle>Price Configurations ({filteredConfigs.length})</CardTitle>
              <CardDescription>
                Manage pricing configurations for airport services
              </CardDescription>
            </div>
            <Button onClick={onAdd} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Price Config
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
                  placeholder="Search by service option or time range..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={optionFilter} onValueChange={setOptionFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Options</SelectItem>
                {AIRPORT_SERVICE_OPTIONS.map(option => (
                  <SelectItem key={option.id} value={option.id.toString()}>
                    {option.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={paxFilter} onValueChange={setPaxFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by pax" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pax Types</SelectItem>
                {MULTI_PAX_OPTIONS.map(pax => (
                  <SelectItem key={pax.id} value={pax.id.toString()}>
                    {pax.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Configurations Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Service Option</TableHead>
                  <TableHead>Time Range</TableHead>
                  <TableHead>Pax Type</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredConfigs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                      No price configurations found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredConfigs.map((config) => (
                    <TableRow key={config.id}>
                      <TableCell className="font-medium">#{config.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Settings className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{config.option_name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">{config.time_range?.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {config.time_range?.time_start.slice(0, 5)} - {config.time_range?.time_end.slice(0, 5)}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>{getPaxBadge(config.multi_pax)}</TableCell>
                      <TableCell>
                        <span className="font-semibold text-green-600">
                          {formatPrice(config.price)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-600">
                          {config.type || 'Standard'}
                        </span>
                      </TableCell>
                      <TableCell>{getStatusBadge(config.status)}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(config.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onEdit(config)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => onDelete(config.id)}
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
