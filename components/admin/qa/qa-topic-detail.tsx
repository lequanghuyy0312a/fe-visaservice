'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ArrowLeft, Send, User, Mail, Globe, Calendar, Clock, CheckCircle, Flag, Star, MessageSquare, Edit, Save, X } from 'lucide-react'
import { QATopic, QAComment } from '@/lib/types'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface QATopicDetailProps {
  topic: QATopic
  onClose: () => void
  onUpdate: (topic: QATopic) => void
}

export function QATopicDetail({ topic, onClose, onUpdate }: QATopicDetailProps) {
  const [replyContent, setReplyContent] = useState('')
  const [isReplying, setIsReplying] = useState(false)
  const [editingStatus, setEditingStatus] = useState(false)
  const [editingPriority, setEditingPriority] = useState(false)
  const [newStatus, setNewStatus] = useState(topic.status)
  const [newPriority, setNewPriority] = useState(topic.priority)

  const handleReply = () => {
    if (!replyContent.trim()) return

    const newComment: QAComment = {
      id: Date.now(),
      topic_id: topic.id,
      reply_by_admin: 1,
      your_name: 'Admin',
      content: replyContent,
      created_at: new Date().toISOString(),
      admin_id: 'admin-1'
    }

    const updatedTopic: QATopic = {
      ...topic,
      comments: [...(topic.comments || []), newComment],
      reply_count: (topic.reply_count || 0) + 1,
      last_reply_at: new Date().toISOString(),
      status: topic.status === 'pending' ? 'answered' : topic.status
    }

    onUpdate(updatedTopic)
    setReplyContent('')
    setIsReplying(false)
  }

  const handleStatusUpdate = () => {
    const updatedTopic: QATopic = {
      ...topic,
      status: newStatus
    }
    onUpdate(updatedTopic)
    setEditingStatus(false)
  }

  const handlePriorityUpdate = () => {
    const updatedTopic: QATopic = {
      ...topic,
      priority: newPriority
    }
    onUpdate(updatedTopic)
    setEditingPriority(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />
      case 'answered': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'closed': return <Flag className="h-4 w-4 text-gray-500" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'answered': return 'bg-green-100 text-green-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-blue-100 text-blue-800'
      case 'low': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Topics
          </Button>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {topic.is_featured && (
            <Badge className="bg-yellow-100 text-yellow-800">
              <Star className="h-3 w-3 mr-1" />
              Featured
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* Topic Details */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg sm:text-xl break-words">{topic.title}</CardTitle>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {topic.your_name}
                    </div>
                    <div className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      <span className="break-all">{topic.email}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      {topic.nationality}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(topic.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none">
                <p className="whitespace-pre-wrap break-words">{topic.content}</p>
              </div>
            </CardContent>
          </Card>

          {/* Comments/Replies */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Replies ({topic.reply_count || 0})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="max-h-96">
                <div className="space-y-4">
                  {topic.comments?.map((comment, index) => (
                    <div key={comment.id}>
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className={comment.reply_by_admin ? 'bg-blue-100 text-blue-600' : 'bg-gray-100'}>
                            {comment.reply_by_admin ? 'A' : comment.your_name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2">
                            <span className="font-medium text-sm">{comment.your_name}</span>
                            {comment.reply_by_admin === 1 && (
                              <Badge className="bg-blue-100 text-blue-800 text-xs w-fit">Admin</Badge>
                            )}
                            {comment.is_solution && (
                              <Badge className="bg-green-100 text-green-800 text-xs w-fit">Solution</Badge>
                            )}
                            <span className="text-xs text-muted-foreground">
                              {new Date(comment.created_at).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm whitespace-pre-wrap break-words">{comment.content}</p>
                        </div>
                      </div>
                      {index < (topic.comments?.length || 0) - 1 && <Separator className="my-4" />}
                    </div>
                  ))}
                  
                  {(!topic.comments || topic.comments.length === 0) && (
                    <div className="text-center py-8 text-muted-foreground">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No replies yet. Be the first to respond!</p>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* Reply Form */}
              <div className="mt-6 pt-6 border-t">
                {!isReplying ? (
                  <Button onClick={() => setIsReplying(true)} className="w-full sm:w-auto">
                    <Send className="h-4 w-4 mr-2" />
                    Reply to Customer
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Type your reply here..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      rows={4}
                      className="resize-none"
                    />
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button onClick={handleReply} disabled={!replyContent.trim()} className="w-full sm:w-auto">
                        <Send className="h-4 w-4 mr-2" />
                        Send Reply
                      </Button>
                      <Button variant="outline" onClick={() => {
                        setIsReplying(false)
                        setReplyContent('')
                      }} className="w-full sm:w-auto">
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 sm:space-y-6">
          {/* Status & Priority */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Topic Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Status */}
              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                {!editingStatus ? (
                  <div className="flex items-center justify-between">
                    <Badge className={getStatusColor(topic.status)}>
                      {getStatusIcon(topic.status)}
                      <span className="ml-1 capitalize">{topic.status}</span>
                    </Badge>
                    <Button variant="ghost" size="sm" onClick={() => setEditingStatus(true)}>
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Select value={newStatus} onValueChange={setNewStatus}>
                      <SelectTrigger className="flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="answered">Answered</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex gap-1">
                      <Button size="sm" onClick={handleStatusUpdate}>
                        <Save className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => {
                        setEditingStatus(false)
                        setNewStatus(topic.status)
                      }}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Priority */}
              <div>
                <label className="text-sm font-medium mb-2 block">Priority</label>
                {!editingPriority ? (
                  <div className="flex items-center justify-between">
                    <Badge className={getPriorityColor(topic.priority)}>
                      <span className="capitalize">{topic.priority}</span>
                    </Badge>
                    <Button variant="ghost" size="sm" onClick={() => setEditingPriority(true)}>
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Select value={newPriority} onValueChange={setNewPriority}>
                      <SelectTrigger className="flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex gap-1">
                      <Button size="sm" onClick={handlePriorityUpdate}>
                        <Save className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => {
                        setEditingPriority(false)
                        setNewPriority(topic.priority)
                      }}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Topic Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Created:</span>
                <span>{new Date(topic.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Replies:</span>
                <span>{topic.reply_count || 0}</span>
              </div>
              {topic.last_reply_at && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Last Reply:</span>
                  <span>{new Date(topic.last_reply_at).toLocaleDateString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Response Time:</span>
                <span className="text-green-600">2.4h avg</span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Star className="h-4 w-4 mr-2" />
                {topic.is_featured ? 'Unfeature Topic' : 'Feature Topic'}
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Flag className="h-4 w-4 mr-2" />
                Mark as Resolved
              </Button>
              <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                <X className="h-4 w-4 mr-2" />
                Close Topic
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
