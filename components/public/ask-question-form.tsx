"use client";

import { useState } from 'react';
import { Send, AlertCircle, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

const nationalities = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'kr', label: 'South Korea' },
  { value: 'sg', label: 'Singapore' },
  { value: 'th', label: 'Thailand' },
  { value: 'my', label: 'Malaysia' },
  { value: 'id', label: 'Indonesia' },
  { value: 'ph', label: 'Philippines' },
  { value: 'in', label: 'India' },
  { value: 'cn', label: 'China' }
];

interface AskQuestionFormProps {
  title?: string;
  isReply?: boolean;
  onSubmit?: (data: any) => void;
}

export default function AskQuestionForm({ title = "Ask a Question", isReply = false, onSubmit }: AskQuestionFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    nationality: '',
    subject: '',
    question: '',
    captchaVerified: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.captchaVerified) {
      alert('Please verify that you are not a robot');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (onSubmit) {
      onSubmit(formData);
    }
    
    setSubmitted(true);
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <Card className="shadow-lg border-0">
        <CardContent className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {isReply ? 'Answer Submitted!' : 'Question Submitted!'}
          </h3>
          <p className="text-gray-600 mb-4">
            Thank you for your {isReply ? 'answer' : 'question'}. It will be reviewed and published within 24 hours.
          </p>
          <Button 
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: '',
                email: '',
                nationality: '',
                subject: '',
                question: '',
                captchaVerified: false
              });
            }}
            variant="outline"
          >
            {isReply ? 'Submit Another Answer' : 'Ask Another Question'}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0">
<CardHeader className="relative bg-gradient-to-r from-blue-50 to-blue-100 pb-4">
  {/* Nút Đóng */}
  <button
    className="absolute top-2 right-2 text-gray-500 hover:text-red-500 transition"
    onClick={() => setShowForm(false)} // hoặc gọi callback đóng form
  >
    <X className="w-5 h-5" />
    <span className="sr-only">Close</span>
  </button>

  {/* Tiêu đề và mô tả */}
  <CardTitle className="text-xl font-bold text-gray-900">
    {title}
  </CardTitle>
  <p className="text-sm text-gray-600 mt-1">
    {isReply
      ? 'Share your knowledge and help other travelers'
      : 'Get expert answers to your Vietnam visa questions'}
  </p>
</CardHeader>


      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="text-sm font-semibold text-gray-700 mb-2 block">
                Your Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter your full name"
                className="h-10"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-2 block">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Enter your email address"
                className="h-10"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                We will ONLY use your email to notify you in regards to your submission
              </p>
            </div>
          </div>

          <div>
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">
              Nationality <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.nationality} onValueChange={(value) => handleInputChange('nationality', value)}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select your nationality..." />
              </SelectTrigger>
              <SelectContent>
                {nationalities.map((nationality) => (
                  <SelectItem key={nationality.value} value={nationality.value}>
                    {nationality.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {!isReply && (
            <div>
              <Label htmlFor="subject" className="text-sm font-semibold text-gray-700 mb-2 block">
                Subject <span className="text-red-500">*</span>
              </Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder="Brief description of your question"
                className="h-10"
                required
              />
            </div>
          )}

          <div>
            <Label htmlFor="question" className="text-sm font-semibold text-gray-700 mb-2 block">
              {isReply ? 'Your Answer' : 'Your Question'} <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="question"
              value={formData.question}
              onChange={(e) => handleInputChange('question', e.target.value)}
              placeholder={isReply 
                ? "Provide a detailed answer to help other travelers..."
                : "Describe your question in detail. Include relevant information like your travel dates, nationality, etc."
              }
              className="min-h-[120px] resize-none"
              required
            />
          </div>

          {/* Captcha Simulation */}
          <div className="bg-gray-50 p-4 rounded-lg border">
            <Label className="text-sm font-semibold text-gray-700 mb-3 block">
              Captcha <span className="text-red-500">*</span>
            </Label>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="captcha"
                  checked={formData.captchaVerified}
                  onChange={(e) => handleInputChange('captchaVerified', e.target.checked.toString())}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="captcha" className="text-sm text-gray-700">
                  I'm not a robot
                </label>
              </div>
              <div className="bg-blue-100 px-3 py-2 rounded text-xs text-blue-800 font-medium">
                reCAPTCHA
              </div>
            </div>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">
              * {isReply ? 'Answers' : 'Questions'} & Answers are typically posted within 24 hours, pending approval.
            </AlertDescription>
          </Alert>

          <Button
            type="submit"
            disabled={isSubmitting || !formData.captchaVerified}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white h-12 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Submitting...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Send className="h-4 w-4" />
                <span>{isReply ? 'SUBMIT ANSWER' : 'SUBMIT QUESTION'}</span>
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
