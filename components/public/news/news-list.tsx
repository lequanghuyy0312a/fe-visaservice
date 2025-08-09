"use client";

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import NewsCard from './news-card';
import NewsSidebar from './news-sidebar';

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}

const newsData: NewsArticle[] = [
  {
    id: 1,
    title: "Disadvantages of applying for an e-Visa online",
    excerpt: "Applying for e-Visa online may be the most convenient way to get visa to travel to Vietnam. However, there are also some disadvantages to consider...",
    image: "/placeholder.svg?height=120&width=180&text=E-Visa+Online",
    date: "2024-01-15",
    author: "Admin",
    category: "E-Visa Guide",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Vietnam E-visa Photo Requirements & Size",
    excerpt: "New E-Visa system. Portrait photos and Passport data page image used for applying for Vietnam Visa on new system should meet the following requirements...",
    image: "/placeholder.svg?height=120&width=180&text=Photo+Requirements",
    date: "2024-01-12",
    author: "Support Team",
    category: "Requirements",
    readTime: "3 min read"
  },
  {
    id: 3,
    title: "Official - Gov't increases the duration stay of Visa exemption of citizens from 13 countries to 45 days",
    excerpt: "The Vietnam Government decided to increase duration stay of visa exemption of citizens from 13 countries to 45 days from current 15 days...",
    image: "/placeholder.svg?height=120&width=180&text=Visa+Exemption",
    date: "2024-01-10",
    author: "News Team",
    category: "Policy Update",
    readTime: "4 min read"
  },
  {
    id: 4,
    title: "How to understand the validity, number of entries and duration of stay?",
    excerpt: "A visa is a document that allows you to enter and stay in a foreign country for a specific purpose. The validity, number of entries and duration of stay of a visa...",
    image: "/placeholder.svg?height=120&width=180&text=Visa+Validity",
    date: "2024-01-08",
    author: "Expert Guide",
    category: "Guide",
    readTime: "6 min read"
  },
  {
    id: 5,
    title: "Vietnam to Launch New E-Visa with 3-month Validity",
    excerpt: "The Vietnamese government has announced that it will launch a new e-visa on August 15, 2023. The new e-visa will be valid for up to 90 days for multiple entries...",
    image: "/placeholder.svg?height=120&width=180&text=New+E-Visa",
    date: "2024-01-05",
    author: "Policy Team",
    category: "Announcement",
    readTime: "4 min read"
  }
];

const categories = ['E-Visa Guide', 'Requirements', 'Policy Update', 'Guide', 'Announcement'];

export default function NewsList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredNews = newsData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">Vietnam Visa News</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Stay updated with the latest Vietnam visa news and policy changes</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
              <Input
                placeholder="Search news articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 text-base bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
          </div>
          <div className="md:w-48">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-12 px-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* News Articles */}
        <div className="lg:col-span-2 space-y-6">
          {filteredNews.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>

        {/* Sidebar */}
        <NewsSidebar 
          recentNews={newsData.slice(0, 3)} 
          categories={categories}
        />
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-12">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" disabled className="dark:border-gray-600 dark:text-gray-400">
            Previous
          </Button>
          <Button variant="default" size="sm" className="bg-blue-600 dark:bg-blue-700">
            1
          </Button>
          <Button variant="outline" size="sm" className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
            2
          </Button>
          <Button variant="outline" size="sm" className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
            3
          </Button>
          <Button variant="outline" size="sm" className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
