import { useState } from 'react';
import { Calendar, User, MessageCircle, Eye, ThumbsUp, ThumbsDown, ArrowLeft, CheckCircle, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import AskQuestionForm from '@/components/public/ask-question-form';
import Link from 'next/link';
import QAList from '@/components/public/qa/qa-list';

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

export default function QAPage() {
  return <QAList />;
}
