"use client";

import { Calendar, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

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

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <Card className="shadow-lg border-0 hover:shadow-xl transition-all duration-300 group bg-white dark:bg-gray-800 dark:hover:bg-gray-750">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          <Link href={`/news/${article.id}`} className="md:w-48 h-32 md:h-auto">
            <img
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none cursor-pointer"
            />
          </Link>
          <div className="flex-1 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {article.category}
              </Badge>
              <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {article.readTime}
              </span>
            </div>
            <Link href={`/news/${article.id}`}>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors cursor-pointer">
                {article.title}
              </h3>
            </Link>
            <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
              {article.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center">
                  <User className="h-3 w-3 mr-1" />
                  {article.author}
                </span>
                <span className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(article.date).toLocaleDateString()}
                </span>
              </div>
              <Link href={`/news/${article.id}`}>
                <Button variant="outline" size="sm" className="group-hover:bg-blue-50 group-hover:border-blue-300 dark:group-hover:bg-blue-900 dark:group-hover:border-blue-600 dark:border-gray-600 dark:text-gray-300">
                  Read more →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
