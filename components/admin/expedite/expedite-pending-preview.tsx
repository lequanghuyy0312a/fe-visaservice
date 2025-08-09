'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, User, Mail, Phone, MapPin, Clock, Calendar, Users, FileText, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { ExpeditePendingEvisa, PROCESSING_TIMES } from '@/lib/types';

interface ExpeditePendingPreviewProps {
  application: ExpeditePendingEvisa;
  onDownloadPDF: () => void;
}

export function ExpeditePendingPreview({ application, onDownloadPDF }: ExpeditePendingPreviewProps) {
  const getStatusConfig = (status: string) => {
    const statusConfig = {
      pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      processing: { label: 'Processing', color: 'bg-blue-100 text-blue-800', icon: AlertCircle },
      completed: { label: 'Completed', color: 'bg-green-100 text-green-800', icon: CheckCircle },
      cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800', icon: XCircle }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  const getProcessingTime = (id: number) => {
    return PROCESSING_TIMES.find(pt => pt.id === id);
  };

  const statusConfig = getStatusConfig(application.status || 'pending');
  const processingTime = getProcessingTime(application.processing_time_id);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="space-y-6 print:space-y-4">
      {/* Header */}
      <div className="flex justify-between items-start print:block">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 print:text-xl">
            Expedite Pending E-Visa Application
          </h2>
          <p className="text-gray-600 mt-1">Application ID: #{application.id}</p>
        </div>
        <div className="flex items-center gap-4 print:hidden">
          <div className={`px-3 py-1 rounded-full flex items-center gap-2 ${statusConfig.color}`}>
            <StatusIcon className="h-4 w-4" />
            <span className="font-medium">{statusConfig.label}</span>
          </div>
          <Button onClick={onDownloadPDF} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      <Separator />

      {/* Application Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 print:grid-cols-4 print:gap-2">
        <Card className="print:shadow-none print:border">
          <CardContent className="p-4 print:p-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg print:bg-gray-100">
                <Users className="h-5 w-5 text-blue-600 print:text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Persons</p>
                <p className="text-xl font-bold print:text-lg">{application.number_person}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="print:shadow-none print:border">
          <CardContent className="p-4 print:p-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg print:bg-gray-100">
                <Clock className="h-5 w-5 text-green-600 print:text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Processing</p>
                <p className="text-sm font-bold print:text-xs">{processingTime?.name}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="print:shadow-none print:border">
          <CardContent className="p-4 print:p-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg print:bg-gray-100">
                <Calendar className="h-5 w-5 text-purple-600 print:text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="text-sm font-bold print:text-xs">
                  {new Date(application.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="print:shadow-none print:border">
          <CardContent className="p-4 print:p-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg print:bg-gray-100">
                <FileText className="h-5 w-5 text-orange-600 print:text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="text-sm font-bold print:text-xs">{statusConfig.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact Information */}
      <Card className="print:shadow-none print:border">
        <CardHeader className="print:pb-2">
          <CardTitle className="flex items-center gap-2 print:text-lg">
            <User className="h-5 w-5" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 print:space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:grid-cols-3 print:gap-2">
            <div className="flex items-center gap-3">
              <User className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-medium print:text-sm">{application.contact_customer_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium print:text-sm">{application.contact_email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-medium print:text-sm">{application.contact_phone_number}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Travel Information */}
      <Card className="print:shadow-none print:border">
        <CardHeader className="print:pb-2">
          <CardTitle className="flex items-center gap-2 print:text-lg">
            <MapPin className="h-5 w-5" />
            Travel Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 print:space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2">
            <div>
              <p className="text-sm text-gray-600 mb-1">Entry Port</p>
              <p className="font-medium print:text-sm">{application.entry_port}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Processing Time & Cost</p>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="print:text-xs">
                  {processingTime?.name}
                </Badge>
                <Badge variant="secondary" className="print:text-xs">
                  ${processingTime?.price}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Person Details */}
      <Card className="print:shadow-none print:border">
        <CardHeader className="print:pb-2">
          <CardTitle className="flex items-center gap-2 print:text-lg">
            <Users className="h-5 w-5" />
            Person Details ({application.details?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 print:space-y-2">
            {application.details && application.details.length > 0 ? (
              application.details.map((detail, index) => (
                <div key={detail.id} className="border rounded-lg p-4 print:border print:p-2">
                  <div className="flex items-center justify-between mb-3 print:mb-1">
                    <h4 className="font-medium print:text-sm">Person {index + 1}</h4>
                    {detail.evisa_code && (
                      <Badge variant="outline" className="print:text-xs">
                        {detail.evisa_code}
                      </Badge>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-medium print:text-sm">{detail.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Birth Date</p>
                        <p className="font-medium print:text-sm">
                          {new Date(detail.birth_day).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4 print:py-2">No person details available</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Footer for print */}
      <div className="hidden print:block text-center text-sm text-gray-500 mt-8">
        <p>Generated on {new Date().toLocaleString()}</p>
        <p>Expedite Pending E-Visa Application - Application ID: #{application.id}</p>
      </div>
    </div>
  );
}
