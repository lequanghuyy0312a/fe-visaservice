"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface QAItem {
  id: number;
  question: string;
  answers: number;
  date: string;
}

interface QASidebarProps {
  recentQuestions: QAItem[];
  onAskQuestion: () => void;
}

export default function QASidebar({ recentQuestions, onAskQuestion }: QASidebarProps) {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Ask a Question</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            Can't find what you're looking for? Ask our experts!
          </p>
          <Button 
            className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
            onClick={onAskQuestion}
          >
            Ask Question
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Popular Tags</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2">
            {['e-visa', 'requirements', 'processing-time', 'multiple-entry', 'photo', 'documents', 'extension', 'urgent'].map((tag) => (
              <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-900 dark:border-gray-600 dark:text-gray-300">
                #{tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800">
          <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="space-y-3">
            {recentQuestions.map((item) => (
              <Link href={`/qa/${item.id}`} key={item.id}>
                <div className="border-b border-gray-100 dark:border-gray-700 pb-2 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded cursor-pointer">
                  <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 mb-1 line-clamp-2">
                    {item.question}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.answers} answers • {new Date(item.date).toLocaleDateString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
