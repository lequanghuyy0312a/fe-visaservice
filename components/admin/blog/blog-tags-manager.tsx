"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BlogTag } from '@/lib/types';
import { Plus, Edit, Trash2, Save, X, Tag, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BlogTagsManagerProps {
  tags: BlogTag[];
  onCreateTag: (tag: Omit<BlogTag, 'id' | 'created_at' | 'updated_at'>) => void;
  onUpdateTag: (id: number, tag: Partial<BlogTag>) => void;
  onDeleteTag: (id: number) => void;
  isLoading?: boolean;
}

export default function BlogTagsManager({
  tags,
  onCreateTag,
  onUpdateTag,
  onDeleteTag,
  isLoading = false
}: BlogTagsManagerProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    color: '#6B7280'
  });

  const colors = [
    '#6B7280', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
  ];

  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'name' && !editingId ? { 
        slug: value.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-') 
      } : {})
    }));
  };

  const handleSubmit = () => {
    if (editingId) {
      onUpdateTag(editingId, formData);
      setEditingId(null);
    } else {
      onCreateTag(formData);
      setShowCreateForm(false);
    }
    setFormData({ name: '', slug: '', color: '#6B7280' });
  };

  const handleEdit = (tag: BlogTag) => {
    setFormData({
      name: tag.name,
      slug: tag.slug,
      color: tag.color || '#6B7280'
    });
    setEditingId(tag.id);
    setShowCreateForm(false);
  };

  const handleCancel = () => {
    setEditingId(null);
    setShowCreateForm(false);
    setFormData({ name: '', slug: '', color: '#6B7280' });
  };

  const handleQuickAdd = (tagName: string) => {
    const slug = tagName.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
    onCreateTag({
      name: tagName,
      slug,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Tags</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Create tags to help categorize and organize your content
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} disabled={showCreateForm || editingId !== null}>
          <Plus className="h-4 w-4 mr-2" />
          Add Tag
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Create/Edit Form */}
      {(showCreateForm || editingId !== null) && (
        <Card className="border-2 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle>
              {editingId ? 'Edit Tag' : 'Create New Tag'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Tag name"
                />
              </div>
              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => handleInputChange('slug', e.target.value)}
                  placeholder="tag-slug"
                />
              </div>
            </div>

            <div>
              <Label>Color</Label>
              <div className="flex items-center gap-2 mt-2">
                {colors.map(color => (
                  <button
                    key={color}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 transition-all duration-200",
                      formData.color === color 
                        ? "border-gray-900 dark:border-white scale-110" 
                        : "border-gray-300 dark:border-gray-600 hover:scale-105"
                    )}
                    style={{ backgroundColor: color }}
                    onClick={() => handleInputChange('color', color)}
                  />
                ))}
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => handleInputChange('color', e.target.value)}
                  className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button onClick={handleSubmit} disabled={!formData.name.trim()}>
                <Save className="h-4 w-4 mr-2" />
                {editingId ? 'Update' : 'Create'}
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Add Suggestions */}
      {!showCreateForm && !editingId && searchTerm && !filteredTags.some(tag =>
        tag.name.toLowerCase() === searchTerm.toLowerCase()
      ) && (
        <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Create tag: <strong>"{searchTerm}"</strong>
                </span>
              </div>
              <Button
                size="sm"
                onClick={() => handleQuickAdd(searchTerm)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-3 w-3 mr-1" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tags Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {filteredTags.map(tag => (
          <Card key={tag.id} className="hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-3">
              <div className="flex items-center justify-between mb-2">
                <Badge
                  style={{ 
                    backgroundColor: tag.color || '#6B7280',
                    color: 'white'
                  }}
                  className="text-xs font-medium"
                >
                  {tag.name}
                </Badge>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(tag)}
                    disabled={editingId !== null || showCreateForm}
                    className="h-6 w-6 p-0"
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteTag(tag.id)}
                    className="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                    disabled={editingId !== null || showCreateForm}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  /{tag.slug}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {tag.post_count || 0} posts
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(tag.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTags.length === 0 && searchTerm && (
        <Card>
          <CardContent className="p-8 text-center">
            <Tag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No tags found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No tags match your search term "{searchTerm}"
            </p>
            <Button onClick={() => handleQuickAdd(searchTerm)}>
              <Plus className="h-4 w-4 mr-2" />
              Create "{searchTerm}" tag
            </Button>
          </CardContent>
        </Card>
      )}

      {tags.length === 0 && !showCreateForm && !searchTerm && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No tags yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Create your first tag to help organize your content.
            </p>
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create First Tag
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
