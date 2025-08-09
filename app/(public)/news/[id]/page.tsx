"use client";

import { useState } from 'react';
import { Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin, ArrowLeft, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

// Mock data - replace with actual API call
const articleData = {
  id: 1,
  title: "Disadvantages of applying for an e-Visa online",
  content: `
    <div class="prose max-w-none">
      <p class="lead">Applying for e-Visa online may be the most convenient way to get visa to travel to Vietnam. However, there are also some disadvantages to consider when choosing this method.</p>
      
      <h2>1. Technical Issues and System Downtime</h2>
      <p>One of the main disadvantages of applying for an e-Visa online is the potential for technical issues. The online system may experience downtime, slow loading times, or other technical problems that can delay your application process.</p>
      
      <h2>2. Limited Customer Support</h2>
      <p>When applying online, you may have limited access to customer support compared to applying through a visa agency or embassy. If you encounter problems or have questions, it may be more difficult to get immediate assistance.</p>
      
      <h2>3. Internet Connection Requirements</h2>
      <p>A stable internet connection is essential for completing the online application. If you're in an area with poor internet connectivity, this could pose a significant challenge.</p>
      
      <h2>4. Digital Document Requirements</h2>
      <p>All documents must be in digital format, which means you need to scan or photograph your documents. Poor quality images can lead to application rejection.</p>
      
      <h2>5. Payment Security Concerns</h2>
      <p>Some applicants may have concerns about making online payments, especially if they're not familiar with the payment platform or have security concerns about sharing financial information online.</p>
      
      <h2>Conclusion</h2>
      <p>While e-Visa applications offer convenience and speed, it's important to be aware of these potential disadvantages. Consider your specific situation and needs when deciding whether to apply online or through traditional methods.</p>
    </div>
  `,
  image: "/placeholder.svg?height=400&width=800&text=E-Visa+Online+Application",
  date: "2024-01-15",
  author: "Admin",
  category: "E-Visa Guide",
  readTime: "5 min read",
  tags: ["e-visa", "online-application", "disadvantages", "vietnam-visa"],
  views: 1250,
  shares: 45
};

const relatedArticles = [
  {
    id: 2,
    title: "Vietnam E-visa Photo Requirements & Size",
    excerpt: "New E-Visa system. Portrait photos and Passport data page image used for applying...",
    image: "/placeholder.svg?height=80&width=120&text=Photo+Requirements",
    date: "2024-01-12",
    category: "Requirements"
  },
  {
    id: 3,
    title: "How to understand the validity, number of entries and duration of stay?",
    excerpt: "A visa is a document that allows you to enter and stay in a foreign country...",
    image: "/placeholder.svg?height=80&width=120&text=Visa+Validity",
    date: "2024-01-08",
    category: "Guide"
  },
  {
    id: 4,
    title: "Vietnam to Launch New E-Visa with 3-month Validity",
    excerpt: "The Vietnamese government has announced that it will launch a new e-visa...",
    image: "/placeholder.svg?height=80&width=120&text=New+E-Visa",
    date: "2024-01-05",
    category: "Announcement"
  }
];

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = (platform: string) => {
    setIsSharing(true);
    // Simulate sharing
    setTimeout(() => setIsSharing(false), 1000);
    
    const url = window.location.href;
    const title = articleData.title;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
        break;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 dark:bg-gray-900 dark:text-gray-100">
      {/* Back Button */}
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={() => window.history.back()}
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="">Back to News</span>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <article className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Article Header */}
            <div className="relative">
              <img
                src={articleData.image || "/placeholder.svg"}
                alt={articleData.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-blue-600 ">
                  {articleData.category}
                </Badge>
              </div>
            </div>

            <div className="p-8">
              {/* Title and Meta */}
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">
                  {articleData.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-200 b-4">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>By {articleData.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(articleData.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{articleData.readTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span>{articleData.views} views</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {articleData.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator className="mb-6" />

              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: articleData.content }}
              />

              <Separator className="my-8" />

              {/* Share Section */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Share2 className="h-5 w-5 text-gray-600 dark:text-gray-200" />
                  <span className="font-semibold text-gray-700">Share this article:</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare('facebook')}
                    disabled={isSharing}
                    className="text-blue-600 border-blue-600  hover:bg-blue-50 dark:text-blue-50 dark:border-blue-50  dark:hover:bg-blue-700"
                  >
                    <Facebook className="h-4 w-4 mr-1" />
                    Facebook
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare('twitter')}
                    disabled={isSharing}
                          className="text-blue-600 border-blue-600  hover:bg-blue-50 dark:text-blue-50 dark:border-blue-50  dark:hover:bg-blue-700"
                  >
                    <Twitter className="h-4 w-4 mr-1" />
                    Twitter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare('linkedin')}
                    disabled={isSharing}
                         className="text-blue-600 border-blue-600  hover:bg-blue-50 dark:text-blue-50 dark:border-blue-50  dark:hover:bg-blue-700"
                  >
                    <Linkedin className="h-4 w-4 mr-1" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 dark:text-gray-100">
          {/* Related Articles */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-250 dark:from-blue-700 dark:to-blue-600">
              <CardTitle className="text-lg">Related Articles</CardTitle>
            </CardHeader>600
            <CardContent className="p-4">
              <div className="space-y-4">
                {relatedArticles.map((article) => (
                  <Link href={`/information/news/${article.id}`} key={article.id}>
                    <div className="flex space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                      <img
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        className="w-16 h-12 object-cover rounded flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm   mb-1 line-clamp-2">
                          {article.title}
                        </h4>
                        <div className="flex items-center space-x-2 text-xs dark:text-gray-200">
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                          <span className="dark:text-gray-200">{new Date(article.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Newsletter Signup */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-100 to-green-250 dark:from-green-700 dark:to-green-600">
              <CardTitle className="text-lg">Stay Updated</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <p className="text-sm text-gray-600 dark:text-gray-200 mb-4">
                Get the latest Vietnam visa news and updates delivered to your inbox.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
                />
                <Button className="w-full bg-green-600 hover:bg-green-700 text-sm">
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Popular Tags */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-purple-100 to-purple-250 dark:from-purple-700 dark:to-purple-600">
              <CardTitle className="text-lg dark:text-grray">Popular Tags</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-2">
                {['e-visa', 'requirements', 'processing-time', 'photo-specs', 'multiple-entry', 'business-visa', 'tourist-visa', 'urgent-processing'].map((tag) => (
                  <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-purple-50 text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
