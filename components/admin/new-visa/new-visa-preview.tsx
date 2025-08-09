'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, User, Mail, Phone, MapPin, Clock, Calendar, Users, FileText, CheckCircle, AlertCircle, XCircle, Globe, Plane, Building } from 'lucide-react';
import { NewVisa, VISA_TYPES, PROCESSING_TIMES } from '@/lib/types';

interface NewVisaPreviewProps {
  application: NewVisa;
  onDownloadPDF: () => void;
}

export function NewVisaPreview({ application, onDownloadPDF }: NewVisaPreviewProps) {
  const getStatusConfig = (status: string) => {
    const statusConfig = {
      pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      processing: { label: 'Processing', color: 'bg-blue-100 text-blue-800', icon: AlertCircle },
      approved: { label: 'Approved', color: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'Rejected', color: 'bg-red-100 text-red-800', icon: XCircle },
      completed: { label: 'Completed', color: 'bg-green-100 text-green-800', icon: CheckCircle }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  const getVisaType = (id: number) => {
    return VISA_TYPES.find(vt => vt.id === id);
  };

  const getProcessingTime = (id: number) => {
    return PROCESSING_TIMES.find(pt => pt.id === id);
  };

  const statusConfig = getStatusConfig(application.status || 'pending');
  const visaType = getVisaType(application.type_visa_id);
  const processingTime = getProcessingTime(application.processing_time_id);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="space-y-6 print:space-y-4">
      {/* Header */}
      <div className="flex justify-between items-start print:block">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 print:text-xl">
            Vietnam E-Visa Application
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
                <Globe className="h-5 w-5 text-green-600 print:text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Visa Type</p>
                <p className="text-sm font-bold print:text-xs">{visaType?.name}</p>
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
                <p className="text-sm text-gray-600">Entry Date</p>
                <p className="text-sm font-bold print:text-xs">
                  {new Date(application.entry_date).toLocaleDateString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="print:shadow-none print:border">
          <CardContent className="p-4 print:p-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg print:bg-gray-100">
                <Clock className="h-5 w-5 text-orange-600 print:text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Processing</p>
                <p className="text-sm font-bold print:text-xs">{processingTime?.name}</p>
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
            <Plane className="h-5 w-5" />
            Travel Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 print:space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2">
            <div>
              <p className="text-sm text-gray-600 mb-1">Entry Date</p>
              <p className="font-medium print:text-sm">{new Date(application.entry_date).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Exit Date</p>
              <p className="font-medium print:text-sm">{new Date(application.exit_date).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Duration</p>
              <p className="font-medium print:text-sm">
                {Math.ceil((new Date(application.exit_date).getTime() - new Date(application.entry_date).getTime()) / (1000 * 60 * 60 * 24))} days
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Processing Cost</p>
              <Badge variant="secondary" className="print:text-xs">
                ${processingTime?.price}
              </Badge>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Arrival Port</p>
              <p className="font-medium print:text-sm bg-muted p-3 rounded-md">{application.arrival_port}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Exit Checkpoint</p>
              <p className="font-medium print:text-sm bg-muted p-3 rounded-md">{application.exit_through_checkpoint}</p>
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
                    <h4 className="font-medium print:text-sm">Person {index + 1}: {detail.full_name}</h4>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2 mb-4">
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="font-medium print:text-sm">{detail.phone_number}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <User className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Relationship</p>
                        <p className="font-medium print:text-sm">{detail.relationship}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Building className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Occupation</p>
                        <p className="font-medium print:text-sm">{detail.occupation}</p>
                      </div>
                    </div>
                  </div>

                  {detail.occupation_info && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-1">Occupation Details</p>
                      <p className="text-sm bg-muted p-3 rounded-md print:text-xs">{detail.occupation_info}</p>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Permanent Address</p>
                      <p className="text-sm bg-muted p-3 rounded-md print:text-xs">{detail.permanent_residential_address}</p>
                    </div>
                    
                    {detail.current_resident_address && (
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Current Address</p>
                        <p className="text-sm bg-muted p-3 rounded-md print:text-xs">{detail.current_resident_address}</p>
                      </div>
                    )}
                    
                    {detail.contact_address && (
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Contact Address</p>
                        <p className="text-sm bg-muted p-3 rounded-md print:text-xs">{detail.contact_address}</p>
                      </div>
                    )}
                  </div>

                  {/* Company Information */}
                  {(detail.name_company_agency_school || detail.address_company_agency_school) && (
                    <div className="mt-4 pt-4 border-t">
                      <h5 className="font-medium mb-2 print:text-sm">Company/Agency/School</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2">
                        {detail.name_company_agency_school && (
                          <div>
                            <p className="text-sm text-gray-600">Name</p>
                            <p className="font-medium print:text-sm">{detail.name_company_agency_school}</p>
                          </div>
                        )}
                        {detail.number_company_agency_school && (
                          <div>
                            <p className="text-sm text-gray-600">Phone</p>
                            <p className="font-medium print:text-sm">{detail.number_company_agency_school}</p>
                          </div>
                        )}
                      </div>
                      {detail.address_company_agency_school && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-600 mb-1">Address</p>
                          <p className="text-sm bg-muted p-3 rounded-md print:text-xs">{detail.address_company_agency_school}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Plan to Contact */}
                  {detail.plan_to_contacts && detail.plan_to_contacts.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <h5 className="font-medium mb-2 print:text-sm">Plan to Contact in Vietnam</h5>
                      <div className="space-y-3">
                        {detail.plan_to_contacts.map((contact, contactIndex) => (
                          <div key={contact.id || contactIndex} className="bg-muted/50 p-3 rounded-md">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="print:text-xs">Contact {contactIndex + 1}</Badge>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 print:grid-cols-2 print:gap-2">
                              <div>
                                <p className="text-sm text-gray-600">Hosting Name</p>
                                <p className="font-medium print:text-sm">{contact.name_hosting}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Phone</p>
                                <p className="font-medium print:text-sm">{contact.phone_number}</p>
                              </div>
                            </div>
                            <div className="mt-2">
                              <p className="text-sm text-gray-600">Address</p>
                              <p className="text-sm print:text-xs">{contact.address}</p>
                            </div>
                            <div className="mt-2">
                              <p className="text-sm text-gray-600">Purpose</p>
                              <p className="text-sm print:text-xs">{contact.purpose}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Passport Image */}
                  {detail.passport_img && (
                    <div className="mt-4 pt-4 border-t">
                      <h5 className="font-medium mb-2 print:text-sm">Passport Image</h5>
                      <div className="border rounded-lg p-4 bg-muted/50">
                        <img 
                          src={detail.passport_img || "/placeholder.svg"} 
                          alt={`Passport of ${detail.full_name}`}
                          className="max-w-xs mx-auto block rounded-md"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                        <div className="hidden text-center text-muted-foreground">
                          <FileText className="h-8 w-8 mx-auto mb-2" />
                          <p>Passport image not available</p>
                          <p className="text-xs mt-1">URL: {detail.passport_img}</p>
                        </div>
                      </div>
                    </div>
                  )}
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
        <p>Vietnam E-Visa Application - Application ID: #{application.id}</p>
      </div>
    </div>
  );
}
