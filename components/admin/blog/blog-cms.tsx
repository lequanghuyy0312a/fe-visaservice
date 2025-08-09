"use client";

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BlogPost, BlogCategory, BlogTag, BlogStats } from '@/lib/types';
import BlogStatsDashboard from './blog-stats-dashboard';
import BlogPostsList from './blog-posts-list';
import BlogPostForm from './blog-post-form';
import BlogCategoriesManager from './blog-categories-manager';
import BlogTagsManager from './blog-tags-manager';

export default function BlogCMS() {
  const [activeTab, setActiveTab] = useState('overview');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [showPostForm, setShowPostForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - replace with actual API calls
  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    // Mock categories
    const mockCategories: BlogCategory[] = [
      {
        id: 1,
        name: 'Visa Information',
        slug: 'visa-information',
        description: 'Everything about visa requirements and processes',
        color: '#3B82F6',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        post_count: 15
      },
      {
        id: 2,
        name: 'Travel Tips',
        slug: 'travel-tips',
        description: 'Helpful tips for travelers',
        color: '#10B981',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        post_count: 8
      },
      {
        id: 3,
        name: 'Airport Services',
        slug: 'airport-services',
        description: 'Information about airport services',
        color: '#F59E0B',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        post_count: 5
      }
    ];

    // Mock tags
    const mockTags: BlogTag[] = [
      { id: 1, name: 'Vietnam', slug: 'vietnam', color: '#EF4444', created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z', post_count: 20 },
      { id: 2, name: 'E-Visa', slug: 'e-visa', color: '#8B5CF6', created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z', post_count: 12 },
      { id: 3, name: 'Fast Track', slug: 'fast-track', color: '#06B6D4', created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z', post_count: 8 },
      { id: 4, name: 'Requirements', slug: 'requirements', color: '#84CC16', created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z', post_count: 15 },
      { id: 5, name: 'Processing', slug: 'processing', color: '#F97316', created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z', post_count: 10 }
    ];

    // Mock posts
    const mockPosts: BlogPost[] = [
      {
        id: 1,
        title: 'Complete Guide to Vietnam E-Visa Application',
        slug: 'complete-guide-vietnam-e-visa-application',
        content: '<p>This is a comprehensive guide to applying for a Vietnam E-Visa...</p>',
        excerpt: 'Learn everything you need to know about applying for a Vietnam E-Visa, including requirements, processing time, and step-by-step instructions.',
        thumbnail_url: '/vietnam-visa-guide.png',
        category_id: 1,
        is_published: true,
        published_at: '2024-01-15T10:00:00Z',
        created_at: '2024-01-15T09:00:00Z',
        updated_at: '2024-01-15T10:00:00Z',
        category: mockCategories[0],
        tags: [mockTags[0], mockTags[1], mockTags[3]],
        author: 'Admin',
        reading_time: 5,
        view_count: 1250
      },
      {
        id: 2,
        title: 'Airport Fast-Track Services: What You Need to Know',
        slug: 'airport-fast-track-services-what-you-need-to-know',
        content: '<p>Airport fast-track services can save you time and hassle...</p>',
        excerpt: 'Discover how airport fast-track services work and whether they are worth the investment for your travel needs.',
        thumbnail_url: '/placeholder-82dwl.png',
        category_id: 3,
        is_published: true,
        published_at: '2024-01-10T14:30:00Z',
        created_at: '2024-01-10T13:30:00Z',
        updated_at: '2024-01-10T14:30:00Z',
        category: mockCategories[2],
        tags: [mockTags[2], mockTags[1]],
        author: 'Admin',
        reading_time: 3,
        view_count: 890
      },
      {
        id: 3,
        title: 'Top 10 Travel Tips for First-Time Visitors to Vietnam',
        slug: 'top-10-travel-tips-first-time-visitors-vietnam',
        content: '<p>Planning your first trip to Vietnam? Here are essential tips...</p>',
        excerpt: 'Essential travel tips and advice for first-time visitors to Vietnam, covering everything from culture to currency.',
        category_id: 2,
        is_published: false,
        created_at: '2024-01-12T16:00:00Z',
        updated_at: '2024-01-12T16:00:00Z',
        category: mockCategories[1],
        tags: [mockTags[0]],
        author: 'Admin',
        reading_time: 7,
        view_count: 0
      }
    ];

    setCategories(mockCategories);
    setTags(mockTags);
    setPosts(mockPosts);
  };

  const stats: BlogStats = {
    total_posts: posts.length,
    published_posts: posts.filter(p => p.is_published).length,
    draft_posts: posts.filter(p => !p.is_published).length,
    total_categories: categories.length,
    total_tags: tags.length,
    total_views: posts.reduce((sum, post) => sum + (post.view_count || 0), 0)
  };

  const handleCreatePost = () => {
    setEditingPost(null);
    setShowPostForm(true);
    setActiveTab('posts');
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post);
    setShowPostForm(true);
    setActiveTab('posts');
  };

  const handleSavePost = (postData: Partial<BlogPost>) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (editingPost) {
        // Update existing post
        setPosts(prev => prev.map(p => 
          p.id === editingPost.id 
            ? { ...p, ...postData, updated_at: new Date().toISOString() }
            : p
        ));
      } else {
        // Create new post
        const newPost: BlogPost = {
          id: Date.now(),
          title: postData.title || '',
          slug: postData.slug || '',
          content: postData.content || '',
          excerpt: postData.excerpt || '',
          thumbnail_url: postData.thumbnail_url || '',
          category_id: postData.category_id || 0,
          is_published: postData.is_published || false,
          published_at: postData.is_published ? new Date().toISOString() : undefined,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          category: categories.find(c => c.id === postData.category_id),
          tags: postData.tags || [],
          author: 'Admin',
          reading_time: Math.ceil((postData.content || '').replace(/<[^>]*>/g, '').split(' ').length / 200),
          view_count: 0
        };
        setPosts(prev => [newPost, ...prev]);
      }
      
      setShowPostForm(false);
      setEditingPost(null);
      setIsLoading(false);
    }, 1000);
  };

  const handleDeletePost = (postId: number) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(prev => prev.filter(p => p.id !== postId));
    }
  };

  const handleTogglePublish = (postId: number, isPublished: boolean) => {
    setPosts(prev => prev.map(p => 
      p.id === postId 
        ? { 
            ...p, 
            is_published: isPublished,
            published_at: isPublished ? new Date().toISOString() : undefined,
            updated_at: new Date().toISOString()
          }
        : p
    ));
  };

  const handleCreateCategory = (categoryData: Omit<BlogCategory, 'id' | 'created_at' | 'updated_at'>) => {
    const newCategory: BlogCategory = {
      id: Date.now(),
      ...categoryData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      post_count: 0
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const handleUpdateCategory = (id: number, categoryData: Partial<BlogCategory>) => {
    setCategories(prev => prev.map(c => 
      c.id === id 
        ? { ...c, ...categoryData, updated_at: new Date().toISOString() }
        : c
    ));
  };

  const handleDeleteCategory = (id: number) => {
    if (confirm('Are you sure you want to delete this category?')) {
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleCreateTag = (tagData: Omit<BlogTag, 'id' | 'created_at' | 'updated_at'>) => {
    const newTag: BlogTag = {
      id: Date.now(),
      ...tagData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      post_count: 0
    };
    setTags(prev => [...prev, newTag]);
  };

  const handleUpdateTag = (id: number, tagData: Partial<BlogTag>) => {
    setTags(prev => prev.map(t => 
      t.id === id 
        ? { ...t, ...tagData, updated_at: new Date().toISOString() }
        : t
    ));
  };

  const handleDeleteTag = (id: number) => {
    if (confirm('Are you sure you want to delete this tag?')) {
      setTags(prev => prev.filter(t => t.id !== id));
    }
  };

  if (showPostForm) {
    return (
      <BlogPostForm
        post={editingPost || undefined}
        categories={categories}
        tags={tags}
        onSave={handleSavePost}
        onCancel={() => {
          setShowPostForm(false);
          setEditingPost(null);
        }}
        isLoading={isLoading}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Blog Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your blog content, categories, and tags
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="tags">Tags</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <BlogStatsDashboard stats={stats} />
        </TabsContent>

        <TabsContent value="posts" className="space-y-6">
          <BlogPostsList
            posts={posts}
            categories={categories}
            onCreatePost={handleCreatePost}
            onEditPost={handleEditPost}
            onDeletePost={handleDeletePost}
            onTogglePublish={handleTogglePublish}
            isLoading={isLoading}
          />
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <BlogCategoriesManager
            categories={categories}
            onCreateCategory={handleCreateCategory}
            onUpdateCategory={handleUpdateCategory}
            onDeleteCategory={handleDeleteCategory}
            isLoading={isLoading}
          />
        </TabsContent>

        <TabsContent value="tags" className="space-y-6">
          <BlogTagsManager
            tags={tags}
            onCreateTag={handleCreateTag}
            onUpdateTag={handleUpdateTag}
            onDeleteTag={handleDeleteTag}
            isLoading={isLoading}
          />
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Blog Settings
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Blog settings and configuration options coming soon.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
