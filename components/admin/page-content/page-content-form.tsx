"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Save, Eye, ArrowLeft, FileText, Globe, Tag, Calendar, User, Hash } from 'lucide-react';
import { PageContent, PAGE_POSITIONS, PagePosition } from '@/lib/types';
import RichTextEditor from './rich-text-editor';

interface PageContentFormProps {
  pageContent?: PageContent;
  onSave: (data: Partial<PageContent>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function PageContentForm({ 
  pageContent, 
  onSave, 
  onCancel, 
  isLoading = false 
}: PageContentFormProps) {
  const [formData, setFormData] = useState<Partial<PageContent>>({
    position: '',
    title: '',
    content: '',
    meta_title: '',
    meta_description: '',
    keywords: '',
    status: 'draft',
    ...pageContent
  });

  const [showPreview, setShowPreview] = useState(false);
  const [activeTab, setActiveTab] = useState('content');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleContentChange = (content: string) => {
    setFormData(prev => ({ ...prev, content }));
  };

  const isEditing = !!pageContent?.id;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Pages
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              {isEditing ? 'Edit Page Content' : 'Create New Page'}
            </h1>
            <p className="text-muted-foreground">
              {isEditing ? `Editing: ${PAGE_POSITIONS[formData.position as PagePosition]}` : 'Create content for a new page'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Dialog open={showPreview} onOpenChange={setShowPreview}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh]">
              <DialogHeader>
                <DialogTitle>Page Preview</DialogTitle>
              </DialogHeader>
              <ScrollArea className="h-[60vh]">
                <div className="p-6">
                  <h1 className="text-3xl font-bold mb-4">{formData.title}</h1>
                  <div 
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: formData.content || '' }}
                  />
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
          
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || !formData.title || !formData.position}
          >
            <Save className="h-4 w-4 mr-2" />
            {isLoading ? 'Saving...' : 'Save Page'}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Page Content
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="position">Page Position *</Label>
                    <Select 
                      value={formData.position} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, position: value }))}
                      disabled={isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select page position" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(PAGE_POSITIONS).map(([key, label]) => (
                          <SelectItem key={key} value={key}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select 
                      value={formData.status} 
                      onValueChange={(value: 'published' | 'draft' | 'archived') => 
                        setFormData(prev => ({ ...prev, status: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Page Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter page title"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Content</Label>
                  <RichTextEditor
                    content={formData.content || ''}
                    onChange={handleContentChange}
                    placeholder="Write your page content here..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Page Info */}
            {isEditing && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Page Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge variant={
                      formData.status === 'published' ? 'default' : 
                      formData.status === 'draft' ? 'secondary' : 'destructive'
                    }>
                      {formData.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Version:</span>
                    <span>v{pageContent?.version || 1}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Updated:</span>
                    <span>{pageContent?.updated_at ? new Date(pageContent.updated_at).toLocaleDateString() : 'Never'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Updated by:</span>
                    <span>{pageContent?.updated_by || 'Unknown'}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* SEO Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-sm">
                  <Globe className="h-4 w-4 mr-2" />
                  SEO Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="meta_title">Meta Title</Label>
                  <Input
                    id="meta_title"
                    value={formData.meta_title}
                    onChange={(e) => setFormData(prev => ({ ...prev, meta_title: e.target.value }))}
                    placeholder="SEO title for search engines"
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.meta_title?.length || 0}/60 characters
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meta_description">Meta Description</Label>
                  <Textarea
                    id="meta_description"
                    value={formData.meta_description}
                    onChange={(e) => setFormData(prev => ({ ...prev, meta_description: e.target.value }))}
                    placeholder="Brief description for search engines"
                    rows={3}
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.meta_description?.length || 0}/160 characters
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keywords">Keywords</Label>
                  <Input
                    id="keywords"
                    value={formData.keywords}
                    onChange={(e) => setFormData(prev => ({ ...prev, keywords: e.target.value }))}
                    placeholder="keyword1, keyword2, keyword3"
                  />
                  <p className="text-xs text-muted-foreground">
                    Separate keywords with commas
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setShowPreview(true)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Page
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => {
                    const slug = formData.title?.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
                    setFormData(prev => ({ ...prev, slug }));
                  }}
                >
                  <Hash className="h-4 w-4 mr-2" />
                  Generate Slug
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
