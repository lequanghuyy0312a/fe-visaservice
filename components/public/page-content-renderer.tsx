"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Clock } from 'lucide-react';

interface PageContentData {
  id: string;
  title: string;
  content: string;
  lastUpdated: string;
  updatedBy: string;
  status: 'published' | 'draft';
  tags?: string[];
}

interface PageContentRendererProps {
  pageData: PageContentData;
  showMeta?: boolean;
}

export default function PageContentRenderer({ pageData, showMeta = true }: PageContentRendererProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Card className="shadow-lg border-0">
        <CardContent className="p-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {pageData.title}
            </h1>
            
            {showMeta && (
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Last updated: {new Date(pageData.lastUpdated).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>Updated by: {pageData.updatedBy}</span>
                </div>
                <Badge 
                  variant={pageData.status === 'published' ? 'default' : 'secondary'}
                  className={pageData.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                >
                  {pageData.status}
                </Badge>
              </div>
            )}

            {pageData.tags && pageData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {pageData.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Page Content */}
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: pageData.content }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
