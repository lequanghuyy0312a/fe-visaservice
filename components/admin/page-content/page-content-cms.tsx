"use client";

import { useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';
import { PageContent, PageContentStats } from '@/lib/types';
import PageContentList from './page-content-list';
import PageContentForm from './page-content-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function PageContentCMS() {
  const [pages, setPages] = useState<PageContent[]>([]);
  const [stats, setStats] = useState<PageContentStats>({
    total_pages: 0,
    published_pages: 0,
    draft_pages: 0,
    archived_pages: 0,
    last_updated: ''
  });
  const [currentPage, setCurrentPage] = useState<PageContent | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [previewPage, setPreviewPage] = useState<PageContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - replace with actual API calls
  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    setIsLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockPages: PageContent[] = [
        {
          id: 1,
          position: 'arrival-fast-track',
          title: 'Arrival Fast-Track Service',
          content: '<h2>Welcome to Arrival Fast-Track</h2><p>Skip the long queues and enjoy priority immigration clearance...</p>',
          meta_title: 'Vietnam Arrival Fast-Track Service | Quick Immigration',
          meta_description: 'Skip immigration queues with our arrival fast-track service at Vietnam airports.',
          keywords: 'vietnam, fast-track, arrival, immigration, airport',
          status: 'published',
          created_at: '2024-01-15T10:00:00Z',
          updated_at: '2024-01-20T14:30:00Z',
          updated_by: 'admin',
          version: 2,
          slug: 'arrival-fast-track'
        },
        {
          id: 2,
          position: 'departure-fast-track',
          title: 'Departure Fast-Track Service',
          content: '<h2>Departure Fast-Track Service</h2><p>Ensure smooth departure with our priority service...</p>',
          meta_title: 'Vietnam Departure Fast-Track | Priority Check-in',
          meta_description: 'Fast-track your departure from Vietnam with priority check-in and security clearance.',
          keywords: 'vietnam, departure, fast-track, airport, priority',
          status: 'published',
          created_at: '2024-01-16T09:00:00Z',
          updated_at: '2024-01-21T11:15:00Z',
          updated_by: 'admin',
          version: 1,
          slug: 'departure-fast-track'
        },
        {
          id: 3,
          position: 'other-visa-service',
          title: 'Other Visa Services',
          content: '<h2>Additional Visa Services</h2><p>We offer comprehensive visa services beyond standard applications...</p>',
          status: 'draft',
          created_at: '2024-01-17T08:00:00Z',
          updated_at: '2024-01-22T16:45:00Z',
          updated_by: 'editor',
          version: 1,
          slug: 'other-visa-services'
        },
        {
          id: 4,
          position: 'about-contact',
          title: 'Contact Us',
          content: '<h2>Get in Touch</h2><p>Contact our team for any questions about visa services...</p>',
          meta_title: 'Contact Vietnam Visa Services | Get Help',
          meta_description: 'Contact our visa experts for assistance with your Vietnam visa application.',
          status: 'published',
          created_at: '2024-01-18T07:00:00Z',
          updated_at: '2024-01-23T13:20:00Z',
          updated_by: 'admin',
          version: 3,
          slug: 'contact'
        },
        {
          id: 5,
          position: 'about-terms',
          title: 'Terms & Conditions',
          content: '<h2>Terms and Conditions</h2><p>Please read our terms and conditions carefully...</p>',
          status: 'published',
          created_at: '2024-01-19T06:00:00Z',
          updated_at: '2024-01-24T10:10:00Z',
          updated_by: 'legal',
          version: 2,
          slug: 'terms-conditions'
        },
        {
          id: 6,
          position: 'about-privacy',
          title: 'Privacy Policy',
          content: '<h2>Privacy Policy</h2><p>Your privacy is important to us. This policy explains...</p>',
          status: 'published',
          created_at: '2024-01-20T05:00:00Z',
          updated_at: '2024-01-25T12:00:00Z',
          updated_by: 'legal',
          version: 1,
          slug: 'privacy-policy'
        }
      ];

      setPages(mockPages);
      
      // Calculate stats
      const newStats: PageContentStats = {
        total_pages: mockPages.length,
        published_pages: mockPages.filter(p => p.status === 'published').length,
        draft_pages: mockPages.filter(p => p.status === 'draft').length,
        archived_pages: mockPages.filter(p => p.status === 'archived').length,
        last_updated: mockPages.reduce((latest, page) => 
          new Date(page.updated_at) > new Date(latest) ? page.updated_at : latest, 
          mockPages[0]?.updated_at || ''
        )
      };
      setStats(newStats);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load pages",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => {
    setCurrentPage(null);
    setIsFormOpen(true);
  };

  const handleEdit = (page: PageContent) => {
    setCurrentPage(page);
    setIsFormOpen(true);
  };

  const handleSave = async (pageData: Partial<PageContent>) => {
    setIsLoading(true);
    try {
      if (currentPage) {
        // Update existing page
        const updatedPage = {
          ...currentPage,
          ...pageData,
          updated_at: new Date().toISOString(),
          updated_by: 'current_user', // Replace with actual user
          version: currentPage.version + 1
        };
        
        setPages(prev => prev.map(p => p.id === currentPage.id ? updatedPage : p));
        toast({
          title: "Success",
          description: "Page updated successfully"
        });
      } else {
        // Create new page
        const newPage: PageContent = {
          id: Date.now(), // Replace with actual ID from API
          ...pageData as PageContent,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          updated_by: 'current_user', // Replace with actual user
          version: 1
        };
        
        setPages(prev => [...prev, newPage]);
        toast({
          title: "Success",
          description: "Page created successfully"
        });
      }
      
      setIsFormOpen(false);
      setCurrentPage(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save page",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this page?')) return;
    
    try {
      setPages(prev => prev.filter(p => p.id !== id));
      toast({
        title: "Success",
        description: "Page deleted successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete page",
        variant: "destructive"
      });
    }
  };

  const handleDuplicate = async (page: PageContent) => {
    try {
      const duplicatedPage: PageContent = {
        ...page,
        id: Date.now(), // Replace with actual ID from API
        title: `${page.title} (Copy)`,
        status: 'draft',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        updated_by: 'current_user',
        version: 1
      };
      
      setPages(prev => [...prev, duplicatedPage]);
      toast({
        title: "Success",
        description: "Page duplicated successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to duplicate page",
        variant: "destructive"
      });
    }
  };

  const handlePreview = (page: PageContent) => {
    setPreviewPage(page);
  };

  if (isFormOpen) {
    return (
      <PageContentForm
        pageContent={currentPage}
        onSave={handleSave}
        onCancel={() => {
          setIsFormOpen(false);
          setCurrentPage(null);
        }}
        isLoading={isLoading}
      />
    );
  }

  return (
    <>
      <PageContentList
        pages={pages}
        onEdit={handleEdit}
        onCreate={handleCreate}
        onDelete={handleDelete}
        onDuplicate={handleDuplicate}
        onPreview={handlePreview}
        isLoading={isLoading}
      />

      {/* Preview Dialog */}
      <Dialog open={!!previewPage} onOpenChange={() => setPreviewPage(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Page Preview: {previewPage?.title}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[60vh]">
            <div className="p-6">
              <h1 className="text-3xl font-bold mb-4">{previewPage?.title}</h1>
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: previewPage?.content || '' }}
              />
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
