'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, Plus, MoreHorizontal, Eye, Edit, Trash2, Download, Plane, Users, DollarSign, Calendar } from 'lucide-react'
import { AirportService, AirportServiceStats, SERVICE_TYPES } from '@/lib/types'

interface AirportServicesListProps {
  onEdit: (service: AirportService) => void
  onPreview: (service: AirportService) => void
  onDelete: (id: number) => void
  onAdd: () => void
}

export function AirportServicesList({ onEdit, onPreview, onDelete, onAdd }: AirportServicesListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [serviceTypeFilter, setServiceTypeFilter] = useState<string>('all')

  // Mock data - replace with actual API call
  const stats: AirportServiceStats = {
    total_bookings: 156,
    active_bookings: 45,
    completed_bookings: 98,
    cancelled_bookings: 13,
    total_travelers: 324,
    total_revenue: 15680,
    avg_travelers_per_booking: 2.1,
    popular_service_type: 'Arrival Fast-Track'
  }

  const services: AirportService[] = [
    {
      id: 1,
      type_of_service: 'Arrival Fast-Track',
      airport_fee_id: 1,
      flight_number: 'VN123',
      number_of_travelers: 2,
      contact_full_name: 'John Smith',
      contact_email_address: 'john@example.com',
      contact_phone_number: '+1234567890',
      contact_special_request: 'Wheelchair assistance needed',
      flight_ticket_image: '/uploads/ticket1.jpg',
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-15T10:30:00Z',
      status: 1,
      airport_fee: {
        id: 1,
        service_type: 'Arrival Fast-Track',
        service_category: 'VIP Service',
        start_time: '06:00',
        end_time: '22:00',
        pax_range: '1-2 pax',
        fee_usd_per_pax: 35,
        status: 1
      },
      total_fee: 70
    },
    {
      id: 2,
      type_of_service: 'Departure Fast-Track',
      airport_fee_id: 2,
      flight_number: 'QR456',
      number_of_travelers: 4,
      contact_full_name: 'Maria Garcia',
      contact_email_address: 'maria@example.com',
      contact_phone_number: '+9876543210',
      contact_special_request: '',
      flight_ticket_image: '/uploads/ticket2.jpg',
      created_at: '2024-01-14T14:20:00Z',
      updated_at: '2024-01-14T14:20:00Z',
      status: 1,
      airport_fee: {
        id: 2,
        service_type: 'Departure Fast-Track',
        service_category: 'Standard Service',
        start_time: '05:00',
        end_time: '23:00',
        pax_range: '3-5 pax',
        fee_usd_per_pax: 25,
        status: 1
      },
      total_fee: 100
    }
  ]

  const filteredServices = services.filter(service => {
    const matchesSearch = 
      service.contact_full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.contact_email_address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.flight_number.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && service.status === 1) ||
      (statusFilter === 'inactive' && service.status === 0)
    
    const matchesServiceType = serviceTypeFilter === 'all' || 
      service.type_of_service === serviceTypeFilter

    return matchesSearch && matchesStatus && matchesServiceType
  })

  const getStatusBadge = (status: number) => {
    switch (status) {
      case 1:
        return <Badge variant="default" className="bg-green-500">Active</Badge>
      case 0:
        return <Badge variant="secondary">Inactive</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const handleDownloadPDF = (service: AirportService) => {
    // Generate PDF download
    const printContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h1>Airport Service Booking</h1>
        <div style="margin: 20px 0;">
          <h2>Service Information</h2>
          <p><strong>Service Type:</strong> ${service.type_of_service}</p>
          <p><strong>Flight Number:</strong> ${service.flight_number}</p>
          <p><strong>Number of Travelers:</strong> ${service.number_of_travelers}</p>
          <p><strong>Total Fee:</strong> $${service.total_fee}</p>
        </div>
        <div style="margin: 20px 0;">
          <h2>Contact Information</h2>
          <p><strong>Name:</strong> ${service.contact_full_name}</p>
          <p><strong>Email:</strong> ${service.contact_email_address}</p>
          <p><strong>Phone:</strong> ${service.contact_phone_number}</p>
          ${service.contact_special_request ? `<p><strong>Special Request:</strong> ${service.contact_special_request}</p>` : ''}
        </div>
        <div style="margin: 20px 0;">
          <h2>Fee Details</h2>
          <p><strong>Service Category:</strong> ${service.airport_fee?.service_category}</p>
          <p><strong>Service Time:</strong> ${service.airport_fee?.start_time} - ${service.airport_fee?.end_time}</p>
          <p><strong>Pax Range:</strong> ${service.airport_fee?.pax_range}</p>
          <p><strong>Fee per Pax:</strong> $${service.airport_fee?.fee_usd_per_pax}</p>
        </div>
      </div>
    `
    
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(printContent)
      printWindow.document.close()
      printWindow.print()
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_bookings}</div>
            <p className="text-xs text-muted-foreground">
              {stats.active_bookings} active bookings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Travelers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_travelers}</div>
            <p className="text-xs text-muted-foreground">
              Avg {stats.avg_travelers_per_booking} per booking
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.total_revenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              From {stats.completed_bookings} completed bookings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Popular Service</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.popular_service_type}</div>
            <p className="text-xs text-muted-foreground">
              Most requested service
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <CardTitle>Airport Services Management</CardTitle>
            <Button onClick={onAdd} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add New Booking
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by name, email, or flight number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select value={serviceTypeFilter} onValueChange={setServiceTypeFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by service type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {SERVICE_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Services Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service Info</TableHead>
                  <TableHead>Contact Details</TableHead>
                  <TableHead>Flight & Travelers</TableHead>
                  <TableHead>Fee</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{service.type_of_service}</div>
                        <div className="text-sm text-muted-foreground">
                          {service.airport_fee?.service_category}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{service.contact_full_name}</div>
                        <div className="text-sm text-muted-foreground">{service.contact_email_address}</div>
                        <div className="text-sm text-muted-foreground">{service.contact_phone_number}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{service.flight_number}</div>
                        <div className="text-sm text-muted-foreground">
                          {service.number_of_travelers} traveler{service.number_of_travelers !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">${service.total_fee}</div>
                        <div className="text-sm text-muted-foreground">
                          ${service.airport_fee?.fee_usd_per_pax}/pax
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(service.status)}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(service.created_at).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onPreview(service)}>
                            <Eye className="mr-2 h-4 w-4" />
                            Preview
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onEdit(service)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownloadPDF(service)}>
                            <Download className="mr-2 h-4 w-4" />
                            Download PDF
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => onDelete(service.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No airport services found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
