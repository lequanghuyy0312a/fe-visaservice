'use client';

import { useState, useEffect } from 'react';
import { ExpeditePendingEvisa, ExpeditePendingEvisaStats } from '@/lib/types';
import { ExpeditePendingList } from './expedite-pending-list';
import { useToast } from '@/hooks/use-toast';

export function ExpeditePendingCMS() {
  const [applications, setApplications] = useState<ExpeditePendingEvisa[]>([]);
  const [stats, setStats] = useState<ExpeditePendingEvisaStats>({
    total_applications: 0,
    pending_applications: 0,
    processing_applications: 0,
    completed_applications: 0,
    cancelled_applications: 0,
    total_persons: 0,
    avg_processing_time: '0 hours'
  });
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Mock data for demonstration
  useEffect(() => {
    const mockApplications: ExpeditePendingEvisa[] = [
      {
        id: 1,
        number_person: 2,
        entry_port: 'Noi Bai International Airport (Hanoi)',
        processing_time_id: 2,
        contact_customer_name: 'John Smith',
        contact_email: 'john.smith@email.com',
        contact_phone_number: '+1-555-0123',
        created_at: '2024-01-15T10:30:00Z',
        updated_at: '2024-01-15T10:30:00Z',
        status: 'processing',
        details: [
          {
            id: 1,
            expedited_pending_evisa_id: 1,
            evisa_code: 'VN2024001',
            email: 'john.smith@email.com',
            birth_day: '1985-03-15',
            created_at: '2024-01-15T10:30:00Z',
            updated_at: '2024-01-15T10:30:00Z'
          },
          {
            id: 2,
            expedited_pending_evisa_id: 1,
            evisa_code: 'VN2024002',
            email: 'jane.smith@email.com',
            birth_day: '1987-07-22',
            created_at: '2024-01-15T10:30:00Z',
            updated_at: '2024-01-15T10:30:00Z'
          }
        ]
      },
      {
        id: 2,
        number_person: 1,
        entry_port: 'Tan Son Nhat International Airport (Ho Chi Minh City)',
        processing_time_id: 1,
        contact_customer_name: 'Maria Garcia',
        contact_email: 'maria.garcia@email.com',
        contact_phone_number: '+34-600-123456',
        created_at: '2024-01-14T14:20:00Z',
        updated_at: '2024-01-16T09:15:00Z',
        status: 'completed',
        details: [
          {
            id: 3,
            expedited_pending_evisa_id: 2,
            evisa_code: 'VN2024003',
            email: 'maria.garcia@email.com',
            birth_day: '1990-12-05',
            created_at: '2024-01-14T14:20:00Z',
            updated_at: '2024-01-14T14:20:00Z'
          }
        ]
      },
      {
        id: 3,
        number_person: 3,
        entry_port: 'Da Nang International Airport',
        processing_time_id: 3,
        contact_customer_name: 'David Wilson',
        contact_email: 'david.wilson@email.com',
        contact_phone_number: '+44-7700-123456',
        created_at: '2024-01-16T16:45:00Z',
        updated_at: '2024-01-16T16:45:00Z',
        status: 'pending',
        details: [
          {
            id: 4,
            expedited_pending_evisa_id: 3,
            evisa_code: '',
            email: 'david.wilson@email.com',
            birth_day: '1982-09-18',
            created_at: '2024-01-16T16:45:00Z',
            updated_at: '2024-01-16T16:45:00Z'
          },
          {
            id: 5,
            expedited_pending_evisa_id: 3,
            evisa_code: '',
            email: 'sarah.wilson@email.com',
            birth_day: '1984-11-30',
            created_at: '2024-01-16T16:45:00Z',
            updated_at: '2024-01-16T16:45:00Z'
          },
          {
            id: 6,
            expedited_pending_evisa_id: 3,
            evisa_code: '',
            email: 'tommy.wilson@email.com',
            birth_day: '2010-04-12',
            created_at: '2024-01-16T16:45:00Z',
            updated_at: '2024-01-16T16:45:00Z'
          }
        ]
      }
    ];

    const mockStats: ExpeditePendingEvisaStats = {
      total_applications: 3,
      pending_applications: 1,
      processing_applications: 1,
      completed_applications: 1,
      cancelled_applications: 0,
      total_persons: 6,
      avg_processing_time: '24 hours'
    };

    setApplications(mockApplications);
    setStats(mockStats);
    setLoading(false);
  }, []);

  const handleAdd = async (applicationData: any) => {
    try {
      // In real implementation, this would be an API call
      const newApplication: ExpeditePendingEvisa = {
        id: Date.now(),
        ...applicationData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        details: applicationData.details.map((detail: any, index: number) => ({
          id: Date.now() + index,
          expedited_pending_evisa_id: Date.now(),
          ...detail,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }))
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

  const handleEdit = async (id: number, applicationData: Partial<ExpeditePendingEvisa>) => {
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
Expedite Pending E-Visa Application
Application ID: #${application.id}
Contact: ${application.contact_customer_name}
Email: ${application.contact_email}
Phone: ${application.contact_phone_number}
Persons: ${application.number_person}
Entry Port: ${application.entry_port}
Status: ${application.status}
Created: ${new Date(application.created_at).toLocaleString()}
          `;
          
          const blob = new Blob([content], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `expedite-application-${id}.txt`;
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
    <ExpeditePendingList
      applications={applications}
      stats={stats}
      onAdd={handleAdd}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onDownloadPDF={handleDownloadPDF}
    />
  );
}
