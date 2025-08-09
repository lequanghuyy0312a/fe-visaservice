'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Download, X, Plane, Users, Clock, DollarSign, Phone, Mail, FileText, ImageIcon } from 'lucide-react'
import { AirportService } from '@/lib/types'

interface AirportServicesPreviewProps {
  service: AirportService
  onClose: () => void
}

export function AirportServicesPreview({ service, onClose }: AirportServicesPreviewProps) {
  const handleDownloadPDF = () => {
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Airport Service Booking - ${service.contact_full_name}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 20px; color: #333; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #3b82f6; padding-bottom: 20px; }
          .header h1 { color: #3b82f6; margin: 0; }
          .section { margin: 20px 0; }
          .section h2 { color: #1f2937; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; }
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 15px 0; }
          .info-item { margin: 10px 0; }
          .info-item strong { color: #374151; }
          .traveler-card { border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 5px; }
          .fee-summary { background: #f3f4f6; padding: 15px; border-radius: 5px; margin: 15px 0; }
          .total-fee { font-size: 18px; font-weight: bold; color: #3b82f6; }
          @media print { body { margin: 0; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Airport Service Booking</h1>
          <p>Booking ID: #${service.id} | Date: ${new Date(service.created_at).toLocaleDateString()}</p>
        </div>

        <div class="section">
          <h2>Service Information</h2>
          <div class="info-grid">
            <div class="info-item"><strong>Service Type:</strong> ${service.type_of_service}</div>
            <div class="info-item"><strong>Flight Number:</strong> ${service.flight_number}</div>
            <div class="info-item"><strong>Number of Travelers:</strong> ${service.number_of_travelers}</div>
            <div class="info-item"><strong>Service Category:</strong> ${service.airport_fee?.service_category || 'N/A'}</div>
          </div>
        </div>

        <div class="section">
          <h2>Contact Information</h2>
          <div class="info-grid">
            <div class="info-item"><strong>Full Name:</strong> ${service.contact_full_name}</div>
            <div class="info-item"><strong>Email:</strong> ${service.contact_email_address}</div>
            <div class="info-item"><strong>Phone:</strong> ${service.contact_phone_number}</div>
            <div class="info-item"><strong>Special Request:</strong> ${service.contact_special_request || 'None'}</div>
          </div>
        </div>

        <div class="section">
          <h2>Traveler Details</h2>
          ${service.details?.map((detail, index) => `
            <div class="traveler-card">
              <h3>Traveler ${index + 1}</h3>
              <div class="info-item"><strong>Full Name:</strong> ${detail.full_name}</div>
              <div class="info-item"><strong>Passport Image:</strong> ${detail.passport_img ? 'Provided' : 'Not provided'}</div>
              <div class="info-item"><strong>Visa Image:</strong> ${detail.visa_img ? 'Provided' : 'Not provided'}</div>
            </div>
          `).join('') || '<p>No traveler details available</p>'}
        </div>

        <div class="section">
          <h2>Fee Summary</h2>
          <div class="fee-summary">
            <div class="info-item"><strong>Service Hours:</strong> ${service.airport_fee?.start_time || 'N/A'} - ${service.airport_fee?.end_time || 'N/A'}</div>
            <div class="info-item"><strong>Fee per Person:</strong> $${service.airport_fee?.fee_usd_per_pax || 0}</div>
            <div class="info-item"><strong>Number of Travelers:</strong> ${service.number_of_travelers}</div>
            <div class="info-item total-fee"><strong>Total Fee: $${service.total_fee || 0}</strong></div>
          </div>
        </div>

        <div class="section">
          <p><em>This booking was created on ${new Date(service.created_at).toLocaleString()}</em></p>
        </div>
      </body>
      </html>
    `
    
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(printContent)
      printWindow.document.close()
      printWindow.print()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Airport Service Preview</h2>
          <div className="flex items-center gap-2">
            <Button onClick={handleDownloadPDF} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button onClick={onClose} variant="ghost" size="sm">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="text-center border-b pb-6">
            <h1 className="text-2xl font-bold text-blue-600 mb-2">Airport Service Booking</h1>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span>Booking ID: #{service.id}</span>
              <span>•</span>
              <span>Created: {new Date(service.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Service Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plane className="h-5 w-5" />
                Service Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-600">Service Type:</span>
                    <p className="text-lg font-semibold">{service.type_of_service}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Flight Number:</span>
                    <p className="font-semibold">{service.flight_number}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-600">Number of Travelers:</span>
                    <p className="font-semibold">{service.number_of_travelers}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Service Category:</span>
                    <Badge variant="outline">{service.airport_fee?.service_category}</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-600">Full Name:</span>
                    <p className="font-semibold">{service.contact_full_name}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="font-medium text-gray-600">Email:</span>
                    <p>{service.contact_email_address}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="font-medium text-gray-600">Phone:</span>
                    <p>{service.contact_phone_number}</p>
                  </div>
                  {service.flight_ticket_image && (
                    <div className="flex items-center gap-2">
                      <ImageIcon className="h-4 w-4 text-gray-500" />
                      <span className="font-medium text-gray-600">Flight Ticket:</span>
                      <p className="text-blue-600">Image provided</p>
                    </div>
                  )}
                </div>
              </div>
              {service.contact_special_request && (
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-start gap-2">
                    <FileText className="h-4 w-4 text-gray-500 mt-1" />
                    <div>
                      <span className="font-medium text-gray-600">Special Requests:</span>
                      <p className="mt-1 text-gray-700">{service.contact_special_request}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Traveler Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Traveler Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {service.details?.map((detail, index) => (
                  <div key={index} className="border rounded-lg p-4 bg-gray-50">
                    <h4 className="font-semibold mb-3 text-blue-600">Traveler {index + 1}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <span className="font-medium text-gray-600">Full Name:</span>
                        <p className="font-semibold">{detail.full_name}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Passport Image:</span>
                        <p className={detail.passport_img ? 'text-green-600' : 'text-gray-500'}>
                          {detail.passport_img ? 'Provided' : 'Not provided'}
                        </p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Visa Image:</span>
                        <p className={detail.visa_img ? 'text-green-600' : 'text-gray-500'}>
                          {detail.visa_img ? 'Provided' : 'Not provided'}
                        </p>
                      </div>
                    </div>
                  </div>
                )) || (
                  <p className="text-gray-500 text-center py-4">No traveler details available</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Fee Summary */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <DollarSign className="h-5 w-5" />
                Fee Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-gray-600">Service Hours:</span>
                    <p>{service.airport_fee?.start_time} - {service.airport_fee?.end_time}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Fee per Person:</span>
                    <p className="font-semibold">${service.airport_fee?.fee_usd_per_pax}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-600">Number of Travelers:</span>
                    <p className="font-semibold">{service.number_of_travelers}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Total Fee:</span>
                    <p className="text-2xl font-bold text-blue-600">${service.total_fee}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-blue-200">
                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Calculation: {service.number_of_travelers} travelers × ${service.airport_fee?.fee_usd_per_pax} = ${service.total_fee}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 pt-4 border-t">
            <p>This booking was created on {new Date(service.created_at).toLocaleString()}</p>
            <p>Last updated: {new Date(service.updated_at).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
