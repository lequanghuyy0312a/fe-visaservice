"use client";

import { useState } from 'react';
import { Calendar, User, MessageCircle, Eye, ThumbsUp, ThumbsDown, ArrowLeft, CheckCircle, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import AskQuestionForm from '@/components/public/ask-question-form';
import Link from 'next/link';

// Mock data
const questionData = {
  id: 1,
  question: "Can I enter and exit Vietnam multiple times with an e-visa?",
  description: "I'm planning to visit Vietnam multiple times over the next few months for business purposes. I want to know if I can use a single e-visa for multiple entries, or if I need to apply for a new visa each time I want to enter the country. Also, what are the requirements for multiple entry visas?",
  author: "TravelExplorer",
  date: "2024-01-16",
  answers: 3,
  views: 245,
  votes: 12,
  status: "answered",
  category: "E-Visa",
  tags: ["multiple-entry", "e-visa", "travel", "business"]
};

const answersData = [
  {
    id: 1,
    content: "Yes, you can get a multiple entry e-visa for Vietnam! The Vietnamese government offers e-visas with multiple entry options that are valid for up to 90 days. Here are the key points:\n\n1. **Multiple Entry E-Visa**: Available for both tourist and business purposes\n2. **Validity**: Up to 90 days from the date of issue\n3. **Stay Duration**: Each entry allows you to stay up to 30 days\n4. **Cost**: Slightly higher than single entry visas\n\nWhen applying, make sure to select 'Multiple Entry' option and provide a clear explanation of why you need multiple entries.",
    author: "VisaExpert2024",
    date: "2024-01-16",
    votes: 8,
    isAccepted: true,
    isExpert: true
  },
  {
    id: 2,
    content: "I had the same question last year and got a multiple entry e-visa. It worked perfectly for my 3 business trips to Vietnam. The process is straightforward - just select multiple entry when applying and pay the additional fee. Make sure your passport is valid for at least 6 months from your planned entry date.",
    author: "BusinessTraveler",
    date: "2024-01-16",
    votes: 5,
    isAccepted: false,
    isExpert: false
  },
  {
    id: 3,
    content: "One important thing to note is that even with a multiple entry visa, you still need to respect the maximum stay duration per entry. If you overstay, you might face penalties or difficulties with future applications. Always plan your trips accordingly and keep track of your entry/exit dates.",
    author: "VietnamRegular",
    date: "2024-01-17",
    votes: 3,
    isAccepted: false,
    isExpert: false
  }
];

export default function QADetailPage({ params }: { params: { id: string } }) {
  const [showAnswerForm, setShowAnswerForm] = useState(false);
  const [userVotes, setUserVotes] = useState<{[key: number]: 'up' | 'down' | null}>({});
  const [showNewQuestionForm, setShowNewQuestionForm] = useState(false);

  const handleVote = (answerId: number, voteType: 'up' | 'down') => {
    setUserVotes(prev => ({
      ...prev,
      [answerId]: prev[answerId] === voteType ? null : voteType
    }));
  };

  const handleAnswerSubmit = (data: any) => {
    console.log('New answer submitted:', data);
    setShowAnswerForm(false);
    // Here you would typically send the data to your API
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 dark:text-gray-100">
      {/* Back Button */}
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={() => window.history.back()}
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Q&A</span>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Question Card */}
          <Card className="shadow-lg border-0">
            <CardContent className="p-4">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  Q
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {questionData.category}
                    </Badge>
                    <Badge 
                      variant="default"
                      className="bg-green-100 text-green-800"
                    >
                      Answered
                    </Badge>
                  </div>
                  <h1 className="text-2xl font-bold  mb-4">
                    {questionData.question}
                  </h1>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                    {questionData.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-200 mb-4">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>Asked by {questionData.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(questionData.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{questionData.answers} answers</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{questionData.views} views</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{questionData.votes} votes</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {questionData.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Answers Section */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-250 to-green-100 from-green-600 to-green-400">
              <CardTitle className="text-xl flex items-center">
                <MessageCircle className="h-5 w-5 mr-2 text-green-700 dark:text-gray-200" />
                {answersData.length} Answers
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {answersData.map((answer, index) => (
                <div key={answer.id} className={`p-6 ${index < answersData.length - 1 ? 'border-b' : ''}`}>
                  <div className="flex items-start space-x-4">
                    <div className="flex flex-col items-center space-y-2">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className={answer.isExpert ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'}>
                          {answer.author.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      
                      {/* Vote buttons */}
                      <div className="flex flex-col items-center space-y-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleVote(answer.id, 'up')}
                          className={`p-1 h-8 w-8 ${userVotes[answer.id] === 'up' ? 'text-green-600 bg-green-50' : 'text-gray-400 hover:text-green-600'}`}
                        >
                          <ThumbsUp className="h-4 w-4" />
                        </Button>
                        <span className="text-sm font-semibold text-gray-600">
                          {answer.votes + (userVotes[answer.id] === 'up' ? 1 : userVotes[answer.id] === 'down' ? -1 : 0)}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleVote(answer.id, 'down')}
                          className={`p-1 h-8 w-8 ${userVotes[answer.id] === 'down' ? 'text-red-600 bg-red-50' : 'text-gray-400 hover:text-red-600'}`}
                        >
                          <ThumbsDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="font-semibold text-gray-900 dark:text-gray-100">{answer.author}</span>
                        {answer.isExpert && (
                          <Badge className="bg-purple-100 text-purple-800 text-xs">
                            <Award className="h-3 w-3 mr-1" />
                            Expert
                          </Badge>
                        )}
                        {answer.isAccepted && (
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Accepted Answer
                          </Badge>
                        )}
                        <span className="text-sm text-gray-400 dark:text-gray-300">
                          {new Date(answer.date).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="prose prose-sm max-w-none">
                        <p className="text-gray-700 dark:text-gray-200 leading-relaxed whitespace-pre-line">
                          {answer.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Answer Form */}
          <div className="space-y-4">
            {!showAnswerForm ? (
              <Card className="shadow-lg border-0">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold dark:text-gray-100 mb-2">
                    Know the answer?
                  </h3>
                  <p className="dark:text-gray-300 mb-4">
                    Help other travelers by sharing your knowledge and experience.
                  </p>
                  <Button 
                    onClick={() => setShowAnswerForm(true)}
                    className="bg-gradient-to-r from-green-600  to-green-700 hover:from-green-700 hover:to-green-800 text-gray-700 dark:text-gray-300 "
                  >
                    Write an Answer
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <AskQuestionForm 
                title="Post Your Answer"
                isReply={true}
                onSubmit={handleAnswerSubmit}
              />
            )}
          </div>
          {showNewQuestionForm && (
            <AskQuestionForm 
              title="Ask New Question"
              onSubmit={(data) => {
                console.log('New question submitted:', data);
                setShowNewQuestionForm(false);
              }}
            />
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Question Stats */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50 dark:from-blue-600 dark:to-blue-400" >
              <CardTitle className="text-lg">Question Stats</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Views</span>
                  <span className="font-semibold">{questionData.views}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Answers</span>
                  <span className="font-semibold">{questionData.answers}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Votes</span>
                  <span className="font-semibold">{questionData.votes}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Status</span>
                  <Badge className="bg-green-100 text-green-800">
                    {questionData.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Related Questions */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-purple-100 to-purple-50 dark:from-purple-600 dark:to-purple-400">
              <CardTitle className="text-lg">Related Questions</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {[
                { id: 2, question: "What documents do I need for Vietnam e-visa?" },
                { id: 3, question: "How long does e-visa processing take?" },
                { id: 4, question: "Can I extend my Vietnam e-visa?" },
                { id: 5, question: "What are the photo requirements for e-visa?" }
              ].map((item, index) => (
                <Link href={`/information/qa/${item.id}`} key={index}>
                  <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                    <h4 className="font-medium text-sm text-gray-900 dark:text-gray-100 mb-1">
                      {item.question}
                    </h4>
                    <div className="flex items-center space-x-2 text-xs text-gray-600 dark:text-gray-400">
                      <span>{Math.floor(Math.random() * 5) + 1} answers</span>
                      <span>•</span>
                      <span>{Math.floor(Math.random() * 100) + 50} views</span>
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Ask New Question */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-orange-250 to-orange-200 dark:from-orange-600 dark:to-orange-400">
              <CardTitle className="text-lg">Have a Question?</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                Can't find what you're looking for? Ask our community of experts.
              </p>
              <Button 
                className="w-full bg-orange-600 hover:bg-orange-700 text-gray-700 dark:text-gray-900 "
                onClick={() => setShowNewQuestionForm(true)}
              >
                Ask New Question
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
