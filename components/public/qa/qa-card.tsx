"use client";

import { Calendar, User, MessageCircle, Eye, ThumbsUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

interface QAItem {
  id: number;
  question: string;
  excerpt: string;
  author: string;
  date: string;
  answers: number;
  views: number;
  votes: number;
  status: string;
  category: string;
  tags: string[];
}

interface QACardProps {
  qa: QAItem;
  index: number;
}

export default function QACard({ qa, index }: QACardProps) {
  return (
    <Link href={`/qa/${qa.id}`}>
      <Card className="shadow-lg border-0 hover:shadow-xl transition-all duration-300 group cursor-pointer bg-white dark:bg-gray-800 dark:hover:bg-gray-750">
        <CardContent className="p-6 mb-2">
          <div className="flex items-start space-x-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
              index % 5 === 0 ? 'bg-blue-500 dark:bg-blue-600' :
              index % 5 === 1 ? 'bg-green-500 dark:bg-green-600' :
              index % 5 === 2 ? 'bg-red-500 dark:bg-red-600' :
              index % 5 === 3 ? 'bg-purple-500 dark:bg-purple-600' : 'bg-orange-500 dark:bg-orange-600'
            }`}>
              {index + 1}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                  {qa.category}
                </Badge>
                <Badge 
                  variant={qa.status === 'answered' ? 'default' : 'secondary'}
                  className={qa.status === 'answered' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}
                >
                  {qa.status === 'answered' ? 'Answered' : 'Pending'}
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {qa.question}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                {qa.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center">
                  <User className="h-3 w-3 mr-1" />
                  {qa.author}
                </span>
                <span className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(qa.date).toLocaleDateString()}
                </span>
                <span className="flex items-center">
                  <MessageCircle className="h-3 w-3 mr-1" />
                  {qa.answers} answers
                </span>
                <span className="flex items-center">
                  <Eye className="h-3 w-3 mr-1" />
                  {qa.views} views
                </span>
                <span className="flex items-center">
                  <ThumbsUp className="h-3 w-3 mr-1" />
                  {qa.votes} votes
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {qa.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs dark:border-gray-600 dark:text-gray-300">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
