"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface NewsArticle {
  id: number;
  title: string;
  date: string;
}

interface NewsSidebarProps {
  recentNews: NewsArticle[];
  categories: string[];
}

export default function NewsSidebar({ recentNews, categories }: NewsSidebarProps) {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Recent Updates</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="space-y-4">
            {recentNews.map((item) => (
              <div key={item.id} className="border-b border-gray-100 dark:border-gray-700 pb-3 last:border-b-0">
                <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 mb-1 line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(item.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Popular Categories</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{category}</span>
                <Badge variant="outline" className="text-xs dark:border-gray-600 dark:text-gray-300">
                  {Math.floor(Math.random() * 10) + 1}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Stay Updated</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            Get the latest Vietnam visa news and updates delivered to your inbox.
          </p>
          <div className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            <Button className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 text-sm">
              Subscribe
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
