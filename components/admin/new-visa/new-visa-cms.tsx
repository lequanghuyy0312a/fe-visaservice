'use client';

import { useState, useEffect } from 'react';
import { NewVisa, NewVisaStats } from '@/lib/types';
import { NewVisaList } from './new-visa-list';
import { useToast } from '@/hooks/use-toast';

export function NewVisaCMS() {
  const [applications, setApplications] = useState<NewVisa[]>([]);
  const [stats, setStats] = useState<NewVisaStats>({
    total_applications: 0,
    pending_applications: 0,
    processing_applications: 0,
    approved_applications: 0,
    rejected_applications: 0,
    completed_applications: 0,
    total_persons: 0,
    total_contacts: 0,
    avg_processing_time: '0 days'
  });
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Mock data for demonstration
  useEffect(() => {
    const mockApplications: NewVisa[] = [
      {
        id: 1,
        number_person: 2,
        type_visa_id: 1,
        entry_date: '2024-02-15',
        exit_date: '2024-03-15',
        arrival_port: 'Noi Bai International Airport (Hanoi)',
        exit_through_checkpoint: 'Noi Bai International Airport (Hanoi)',
        processing_time_id: 1,
        contact_customer_name: 'John Smith',
        contact_email: 'john.smith@email.com',
        contact_phone_number: '+1-555-0123',
        created_at: '2024-01-15T10:30:00Z',
        updated_at: '2024-01-15T10:30:00Z',
        type_visa_name: 'Tourist Visa (DL)',
        processing_time_name: 'Standard (3-5 days)',
        status: 'processing',
        details: [
          {
            id: 1,
            new_visa_id: 1,
            passport_img: '/passport1.jpg',
            permanent_residential_address: '123 Main St, New York, USA',
            contact_address: '123 Main St, New York, USA',
            phone_number: '+1-555-0123',
            full_name: 'John Smith',
            current_resident_address: '123 Main St, New York, USA',
            relationship: 'Self',
            occupation: 'Engineer',
            occupation_info: 'Software Engineer at Tech Company',
            address_company_agency_school: '456 Tech Ave, New York, USA',
            number_company_agency_school: '+1-555-0456',
            name_company_agency_school: 'Tech Company Inc.',
            created_at: '2024-01-15T10:30:00Z',
            updated_at: '2024-01-15T10:30:00Z',
            plan_to_contacts: [
              {
                id: 1,
                new_visa_detail_id: 1,
                name_hosting: 'Vietnam Hotel',
                phone_number: '+84-123-456789',
                address: '123 Nguyen Hue, Ho Chi Minh City',
                purpose: 'Tourism and sightseeing',
                created_at: '2024-01-15T10:30:00Z',
                updated_at: '2024-01-15T10:30:00Z'
              }
            ]
          },
          {
            id: 2,
            new_visa_id: 1,
            passport_img: '/passport2.jpg',
            permanent_residential_address: '123 Main St, New York, USA',
            contact_address: '123 Main St, New York, USA',
            phone_number: '+1-555-0124',
            full_name: 'Jane Smith',
            current_resident_address: '123 Main St, New York, USA',
            relationship: 'Spouse',
            occupation: 'Teacher',
            occupation_info: 'Elementary School Teacher',
            address_company_agency_school: '789 School St, New York, USA',
            number_company_agency_school: '+1-555-0789',
            name_company_agency_school: 'Elementary School',
            created_at: '2024-01-15T10:30:00Z',
            updated_at: '2024-01-15T10:30:00Z',
            plan_to_contacts: [
              {
                id: 2,
                new_visa_detail_id: 2,
                name_hosting: 'Vietnam Hotel',
                phone_number: '+84-123-456789',
                address: '123 Nguyen Hue, Ho Chi Minh City',
                purpose: 'Tourism and sightseeing',
                created_at: '2024-01-15T10:30:00Z',
                updated_at: '2024-01-15T10:30:00Z'
              }
            ]
          }
        ]
      },
      {
        id: 2,
        number_person: 1,
        type_visa_id: 2,
        entry_date: '2024-02-20',
        exit_date: '2024-05-20',
        arrival_port: 'Tan Son Nhat International Airport (Ho Chi Minh City)',
        exit_through_checkpoint: 'Tan Son Nhat International Airport (Ho Chi Minh City)',
        processing_time_id: 2,
        contact_customer_name: 'Sarah Johnson',
        contact_email: 'sarah.johnson@email.com',
        contact_phone_number: '+1-555-0789',
        created_at: '2024-01-16T14:20:00Z',
        updated_at: '2024-01-16T14:20:00Z',
        type_visa_name: 'Business Visa (DN)',
        processing_time_name: 'Urgent (1-2 days)',
        status: 'approved',
        details: [
          {
            id: 3,
            new_visa_id: 2,
            passport_img: '/passport3.jpg',
            permanent_residential_address: '456 Business Ave, Los Angeles, USA',
            contact_address: '456 Business Ave, Los Angeles, USA',
            phone_number: '+1-555-0789',
            full_name: 'Sarah Johnson',
            current_resident_address: '456 Business Ave, Los Angeles, USA',
            relationship: 'Self',
            occupation: 'Business Manager',
            occupation_info: 'Regional Manager at International Corp',
            address_company_agency_school: '789 Corporate Blvd, Los Angeles, USA',
            number_company_agency_school: '+1-555-0999',
            name_company_agency_school: 'International Corp',
            created_at: '2024-01-16T14:20:00Z',
            updated_at: '2024-01-16T14:20:00Z',
            plan_to_contacts: [
              {
                id: 3,
                new_visa_detail_id: 3,
                name_hosting: 'Vietnam Business Partner',
                phone_number: '+84-987-654321',
                address: '456 Business District, Hanoi',
                purpose: 'Business meetings and negotiations',
                created_at: '2024-01-16T14:20:00Z',
                updated_at: '2024-01-16T14:20:00Z'
              }
            ]
          }
        ]
      },
      {
        id: 3,
        number_person: 1,
        type_visa_id: 1,
        entry_date: '2024-03-01',
        exit_date: '2024-03-15',
        arrival_port: 'Da Nang International Airport',
        exit_through_checkpoint: 'Da Nang International Airport',
        processing_time_id: 1,
        contact_customer_name: 'Michael Brown',
        contact_email: 'michael.brown@email.com',
        contact_phone_number: '+44-7700-123456',
        created_at: '2024-01-17T09:15:00Z',
        updated_at: '2024-01-17T09:15:00Z',
        type_visa_name: 'Tourist Visa (DL)',
        processing_time_name: 'Standard (3-5 days)',
        status: 'pending'
      }
    ];

    const mockStats: NewVisaStats = {
      total_applications: 3,
      pending_applications: 1,
      processing_applications: 1,
      approved_applications: 1,
      rejected_applications: 0,
      completed_applications: 0,
      total_persons: 4,
      total_contacts: 3,
      avg_processing_time: '2.5 days'
    };

    setApplications(mockApplications);
    setStats(mockStats);
    setLoading(false);
  }, []);

  const handleAdd = async (applicationData: any) => {
    try {
      // In real implementation, this would be an API call
      const newApplication: NewVisa = {
        id: Date.now(),
        ...applicationData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        type_visa_name: 'Tourist Visa (DL)', // This would come from the API
        processing_time_name: 'Standard (3-5 days)', // This would come from the API
        details: applicationData.details?.map((detail: any, index: number) => ({
          id: Date.now() + index,
          new_visa_id: Date.now(),
          ...detail,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          plan_to_contacts: detail.plan_to_contacts?.map((contact: any, contactIndex: number) => ({
            id: Date.now() + index + contactIndex,
            new_visa_detail_id: Date.now() + index,
            ...contact,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          })) || []
        })) || []
      };

      setApplications(prev => [newApplication, ...prev]);
      setStats(prev => ({
        ...prev,
        total_applications: prev.total_applications + 1,
        pending_applications: prev.pending_applications + 1,
        total_persons: prev.total_persons + applicationData.number_person
      }));

      toast({
        title: 'Success',
        description: 'Application created successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create application',
        variant: 'destructive',
      });
    }
  };

  const handleEdit = async (id: number, applicationData: Partial<NewVisa>) => {
    try {
      setApplications(prev =>
        prev.map(app =>
          app.id === id
            ? { ...app, ...applicationData, updated_at: new Date().toISOString() }
            : app
        )
      );

      toast({
        title: 'Success',
        description: 'Application updated successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update application',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const application = applications.find(app => app.id === id);
      if (!application) return;

      setApplications(prev => prev.filter(app => app.id !== id));
      setStats(prev => ({
        ...prev,
        total_applications: prev.total_applications - 1,
        [application.status + '_applications']: Math.max(0, (prev as any)[application.status + '_applications'] - 1),
        total_persons: prev.total_persons - application.number_person
      }));

      toast({
        title: 'Success',
        description: 'Application deleted successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete application',
        variant: 'destructive',
      });
    }
  };

  const handleDownloadPDF = async (id: number) => {
    try {
      // In real implementation, this would generate and download a PDF
      toast({
        title: 'Success',
        description: 'PDF download started',
      });
      
      // Mock PDF generation
      setTimeout(() => {
        const application = applications.find(app => app.id === id);
        if (application) {
          // Create a simple text content for demonstration
          const content = `
Vietnam E-Visa Application
Application ID: #${application.id}
Contact: ${application.contact_customer_name}
Email: ${application.contact_email}
Phone: ${application.contact_phone_number}
Persons: ${application.number_person}
Visa Type: ${application.type_visa_name}
Entry Date: ${application.entry_date}
Exit Date: ${application.exit_date}
Arrival Port: ${application.arrival_port}
Status: ${application.status}
Created: ${new Date(application.created_at).toLocaleString()}
          `;
          
          const blob = new Blob([content], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `vietnam-evisa-${id}.txt`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      }, 1000);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to download PDF',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <NewVisaList
      applications={applications}
      stats={stats}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onDownloadPDF={handleDownloadPDF}
    />
  );
}
