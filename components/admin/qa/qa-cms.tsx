'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageSquare, BarChart3, Settings, Plus, Download, Upload, RefreshCw, Bell } from 'lucide-react'
import { QATopic, QAComment, QAStats } from '@/lib/types'
import { QATopicsList } from './qa-topics-list'
import { QATopicDetail } from './qa-topic-detail'
import { QAStatsDashboard } from './qa-stats-dashboard'

// Mock data
const mockTopics: QATopic[] = [
  {
    id: 1,
    your_name: 'John Smith',
    email: 'john.smith@email.com',
    nationality: 'United States',
    title: 'Vietnam visa requirements for US citizens',
    content: 'I am planning to visit Vietnam next month for tourism. What are the current visa requirements for US citizens? Do I need to apply in advance or can I get a visa on arrival?',
    created_at: '2024-01-15T10:30:00Z',
    status: 'pending',
    priority: 'medium',
    reply_count: 0,
    comments: []
  },
  {
    id: 2,
    your_name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    nationality: 'Spain',
    title: 'Business visa processing time',
    content: 'How long does it take to process a business visa for Vietnam? I have an important meeting scheduled in 2 weeks.',
    created_at: '2024-01-14T14:20:00Z',
    status: 'answered',
    priority: 'high',
    reply_count: 2,
    last_reply_at: '2024-01-14T16:45:00Z',
    comments: [
      {
        id: 1,
        topic_id: 2,
        reply_by_admin: 1,
        your_name: 'Admin',
        content: 'Business visa processing typically takes 3-5 business days for standard processing. For urgent cases, we offer expedited processing within 1-2 business days.',
        created_at: '2024-01-14T15:30:00Z',
        admin_id: 'admin-1'
      },
      {
        id: 2,
        topic_id: 2,
        reply_by_admin: 0,
        your_name: 'Maria Garcia',
        content: 'Thank you for the quick response! I would like to proceed with expedited processing.',
        created_at: '2024-01-14T16:45:00Z'
      }
    ]
  },
  {
    id: 3,
    your_name: 'David Chen',
    email: 'david.chen@email.com',
    nationality: 'Canada',
    title: 'Multiple entry visa validity',
    content: 'I need to make several trips to Vietnam over the next 6 months. What is the validity period for a multiple entry visa?',
    created_at: '2024-01-13T09:15:00Z',
    status: 'answered',
    priority: 'low',
    reply_count: 1,
    is_featured: true,
    comments: [
      {
        id: 3,
        topic_id: 3,
        reply_by_admin: 1,
        your_name: 'Admin',
        content: 'Multiple entry visas are available with validity periods of 1 month, 3 months, 6 months, or 1 year. Each stay can be up to 30 days for tourist visas.',
        created_at: '2024-01-13T11:20:00Z',
        admin_id: 'admin-1',
        is_solution: true
      }
    ]
  },
  {
    id: 4,
    your_name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    nationality: 'United Kingdom',
    title: 'Visa extension while in Vietnam',
    content: 'I am currently in Vietnam on a tourist visa that expires in 5 days. Is it possible to extend my visa while I am here?',
    created_at: '2024-01-12T16:45:00Z',
    status: 'pending',
    priority: 'urgent',
    reply_count: 0,
    comments: []
  },
  {
    id: 5,
    your_name: 'Ahmed Hassan',
    email: 'ahmed.hassan@email.com',
    nationality: 'Egypt',
    title: 'Required documents for visa application',
    content: 'What documents do I need to submit for a Vietnam tourist visa application? I want to make sure I have everything ready.',
    created_at: '2024-01-11T13:30:00Z',
    status: 'closed',
    priority: 'medium',
    reply_count: 3,
    comments: [
      {
        id: 4,
        topic_id: 5,
        reply_by_admin: 1,
        your_name: 'Admin',
        content: 'For a tourist visa, you need: 1) Passport with 6+ months validity, 2) Completed application form, 3) Passport photos, 4) Flight itinerary, 5) Hotel bookings.',
        created_at: '2024-01-11T14:15:00Z',
        admin_id: 'admin-1'
      }
    ]
  }
]

const mockStats: QAStats = {
  total_topics: 156,
  pending_topics: 23,
  answered_topics: 98,
  closed_topics: 35,
  total_comments: 287,
  admin_replies: 145,
  avg_response_time: '2.4h',
  satisfaction_rate: 94
}

export function QACms() {
  const [topics, setTopics] = useState<QATopic[]>(mockTopics)
  const [selectedTopic, setSelectedTopic] = useState<QATopic | null>(null)
  const [activeTab, setActiveTab] = useState('overview')

  const handleTopicUpdate = (updatedTopic: QATopic) => {
    setTopics(prev => prev.map(topic => 
      topic.id === updatedTopic.id ? updatedTopic : topic
    ))
    setSelectedTopic(updatedTopic)
  }

  const handleTopicsUpdate = (updatedTopics: QATopic[]) => {
    setTopics(updatedTopics)
  }

  if (selectedTopic) {
    return (
      <QATopicDetail
        topic={selectedTopic}
        onClose={() => setSelectedTopic(null)}
        onUpdate={handleTopicUpdate}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Q&A Management</h1>
          <p className="text-muted-foreground">
            Manage customer questions and provide helpful responses
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{mockStats.pending_topics}</p>
              </div>
              <Badge className="bg-yellow-100 text-yellow-800">
                Needs Attention
              </Badge>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Answered Today</p>
                <p className="text-2xl font-bold text-green-600">12</p>
              </div>
              <Badge className="bg-green-100 text-green-800">
                +8 from yesterday
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response</p>
                <p className="text-2xl font-bold">{mockStats.avg_response_time}</p>
              </div>
              <Badge className="bg-blue-100 text-blue-800">
                Excellent
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
                <p className="text-2xl font-bold">{mockStats.satisfaction_rate}%</p>
              </div>
              <Badge className="bg-green-100 text-green-800">
                High
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="topics" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Topics ({topics.length})
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <QAStatsDashboard stats={mockStats} topics={topics} />
        </TabsContent>

        <TabsContent value="topics" className="space-y-6">
          <QATopicsList
            topics={topics}
            onTopicSelect={setSelectedTopic}
            onTopicsUpdate={handleTopicsUpdate}
          />
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Q&A Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Auto-Response Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Enable auto-acknowledgment</span>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Response time SLA</span>
                      <Badge>24 hours</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Notification Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Email notifications</span>
                      <Button variant="outline" size="sm">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Urgent topic alerts</span>
                      <Button variant="outline" size="sm">Enabled</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Data Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import Topics
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export All Data
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
