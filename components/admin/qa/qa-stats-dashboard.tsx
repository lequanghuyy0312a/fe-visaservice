'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { MessageSquare, Clock, CheckCircle, Flag, TrendingUp, Users, Timer, Star, AlertTriangle, Globe } from 'lucide-react'
import { QAStats, QATopic } from '@/lib/types'

interface QAStatsDashboardProps {
  stats: QAStats
  topics: QATopic[]
}

export function QAStatsDashboard({ stats, topics }: QAStatsDashboardProps) {
  const recentTopics = topics
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)

  const urgentTopics = topics.filter(t => t.priority === 'urgent' && t.status === 'pending')
  
  const topNationalities = topics.reduce((acc, topic) => {
    acc[topic.nationality] = (acc[topic.nationality] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const sortedNationalities = Object.entries(topNationalities)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)

  const responseRate = stats.total_topics > 0 
    ? Math.round((stats.answered_topics / stats.total_topics) * 100)
    : 0

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Topics</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_topics}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending_topics}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting response
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Answered</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.answered_topics}</div>
            <p className="text-xs text-muted-foreground">
              {responseRate}% response rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avg_response_time}</div>
            <p className="text-xs text-muted-foreground">
              -15% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Response Rate Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Response Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Response Rate</span>
                <span>{responseRate}%</span>
              </div>
              <Progress value={responseRate} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Satisfaction Rate</span>
                <span>{stats.satisfaction_rate}%</span>
              </div>
              <Progress value={stats.satisfaction_rate} className="h-2" />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">{stats.answered_topics}</div>
                <div className="text-xs text-muted-foreground">Answered</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-yellow-600">{stats.pending_topics}</div>
                <div className="text-xs text-muted-foreground">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-600">{stats.closed_topics}</div>
                <div className="text-xs text-muted-foreground">Closed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Nationalities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Top Countries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedNationalities.map(([nationality, count], index) => (
                <div key={nationality} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </div>
                    <span className="text-sm font-medium">{nationality}</span>
                  </div>
                  <Badge variant="secondary">{count} topics</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Topics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Recent Topics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTopics.map((topic) => (
                <div key={topic.id} className="flex items-start gap-3 p-3 rounded-lg border">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium line-clamp-1">{topic.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      by {topic.your_name} • {topic.nationality}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(topic.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Badge 
                      className={
                        topic.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        topic.status === 'answered' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }
                    >
                      {topic.status}
                    </Badge>
                    {topic.priority === 'urgent' && (
                      <Badge className="bg-red-100 text-red-800">
                        Urgent
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Urgent Topics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Urgent Topics ({urgentTopics.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {urgentTopics.length > 0 ? (
              <div className="space-y-4">
                {urgentTopics.slice(0, 5).map((topic) => (
                  <div key={topic.id} className="flex items-start gap-3 p-3 rounded-lg border border-red-200 bg-red-50">
                    <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium line-clamp-1">{topic.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        by {topic.your_name} • {topic.nationality}
                      </p>
                      <p className="text-xs text-red-600">
                        {Math.ceil((Date.now() - new Date(topic.created_at).getTime()) / (1000 * 60 * 60 * 24))} days ago
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-sm font-medium mb-2">No urgent topics</h3>
                <p className="text-xs text-muted-foreground">
                  All urgent topics have been addressed.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
