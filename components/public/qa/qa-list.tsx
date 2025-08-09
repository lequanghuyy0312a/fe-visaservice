"use client";

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import QACard from './qa-card';
import QASidebar from './qa-sidebar';
import AskQuestionForm from '@/components/public/ask-question-form';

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

const qaData: QAItem[] = [
  {
    id: 1,
    question: "Can I enter and exit Vietnam multiple times with an e-visa?",
    excerpt: "I'm planning to visit Vietnam multiple times over the next few months. Can I use a single e-visa for multiple entries, or do I need to apply for a new visa each time?",
    author: "TravelExplorer",
    date: "2024-01-16",
    answers: 3,
    views: 245,
    votes: 12,
    status: "answered",
    category: "E-Visa",
    tags: ["multiple-entry", "e-visa", "travel"]
  },
  {
    id: 2,
    question: "What are the photo requirements for Vietnam e-visa application?",
    excerpt: "I'm confused about the photo specifications for the e-visa. What size should it be? What background color? Are there any specific requirements I should know about?",
    author: "PhotoQuery",
    date: "2024-01-15",
    answers: 5,
    views: 189,
    votes: 8,
    status: "answered",
    category: "Requirements",
    tags: ["photo", "requirements", "application"]
  },
  {
    id: 3,
    question: "How long does it take to process a Vietnam e-visa?",
    excerpt: "I need to travel to Vietnam next week. How long does the e-visa processing usually take? Is there an expedited option available?",
    author: "UrgentTraveler",
    date: "2024-01-14",
    answers: 2,
    views: 156,
    votes: 15,
    status: "answered",
    category: "Processing",
    tags: ["processing-time", "urgent", "timeline"]
  },
  {
    id: 4,
    question: "Can I extend my Vietnam e-visa while in the country?",
    excerpt: "I'm currently in Vietnam on an e-visa that expires soon. Is it possible to extend the visa while I'm here, or do I need to leave and reapply?",
    author: "CurrentVisitor",
    date: "2024-01-13",
    answers: 4,
    views: 203,
    votes: 6,
    status: "answered",
    category: "Extension",
    tags: ["extension", "in-country", "renewal"]
  },
  {
    id: 5,
    question: "What documents do I need for Vietnam e-visa application?",
    excerpt: "I'm preparing my e-visa application. What documents are required? Do I need to provide proof of accommodation and flight tickets?",
    author: "FirstTimeVisitor",
    date: "2024-01-12",
    answers: 7,
    views: 312,
    votes: 18,
    status: "answered",
    category: "Documents",
    tags: ["documents", "requirements", "application"]
  }
];

const qaCategories = ['E-Visa', 'Requirements', 'Processing', 'Extension', 'Documents'];

export default function QAList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAskForm, setShowAskForm] = useState(false);

  const filteredQA = qaData.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAskQuestion = () => {
    setShowAskForm(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">Questions & Answers</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Get answers to your Vietnam visa questions from our community of experts</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
              <Input
                placeholder="Search questions..."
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
              {qaCategories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Ask Question Form */}
      {showAskForm && (
        <div className="mb-8">
          <AskQuestionForm 
            onSubmit={(data) => {
              console.log('Question submitted:', data);
              setShowAskForm(false);
            }}
          />
        </div>
      )}

      {/* Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Q&A List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredQA.map((qa, index) => (
            <QACard key={qa.id} qa={qa} index={index} />
          ))}
        </div>

        {/* Sidebar */}
        <QASidebar 
          recentQuestions={qaData.slice(0, 3)} 
          onAskQuestion={handleAskQuestion}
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
