'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { Search, Filter, MoreHorizontal, Eye, MessageSquare, Clock, CheckCircle, Flag, User, Mail, Globe, Calendar, ArrowUpDown, Trash2, Archive, Star } from 'lucide-react'
import { QATopic, QAFilter } from '@/lib/types'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

interface QATopicsListProps {
  topics: QATopic[]
  onTopicSelect: (topic: QATopic) => void
  onTopicsUpdate: (topics: QATopic[]) => void
}

export function QATopicsList({ topics, onTopicSelect, onTopicsUpdate }: QATopicsListProps) {
  const [selectedTopics, setSelectedTopics] = useState<number[]>([])
  const [filter, setFilter] = useState<QAFilter>({})
  const [sortBy, setSortBy] = useState<string>('created_at')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const filteredTopics = topics.filter(topic => {
    if (filter.search && !topic.title.toLowerCase().includes(filter.search.toLowerCase()) && 
        !topic.content.toLowerCase().includes(filter.search.toLowerCase()) &&
        !topic.your_name.toLowerCase().includes(filter.search.toLowerCase())) {
      return false
    }
    if (filter.status && topic.status !== filter.status) return false
    if (filter.priority && topic.priority !== filter.priority) return false
    if (filter.nationality && topic.nationality !== filter.nationality) return false
    return true
  }).sort((a, b) => {
    const aValue = a[sortBy as keyof QATopic]
    const bValue = b[sortBy as keyof QATopic]
    const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0
    return sortOrder === 'asc' ? comparison : -comparison
  })

  const handleSelectAll = (checked: boolean) => {
    setSelectedTopics(checked ? filteredTopics.map(t => t.id) : [])
  }

  const handleSelectTopic = (topicId: number, checked: boolean) => {
    setSelectedTopics(prev => 
      checked 
        ? [...prev, topicId]
        : prev.filter(id => id !== topicId)
    )
  }

  const handleBulkAction = (action: string) => {
    const updatedTopics = topics.map(topic => {
      if (selectedTopics.includes(topic.id)) {
        switch (action) {
          case 'mark-answered':
            return { ...topic, status: 'answered' as const }
          case 'mark-closed':
            return { ...topic, status: 'closed' as const }
          case 'delete':
            return null
          default:
            return topic
        }
      }
      return topic
    }).filter(Boolean) as QATopic[]

    onTopicsUpdate(updatedTopics)
    setSelectedTopics([])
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

  const uniqueNationalities = [...new Set(topics.map(t => t.nationality))]

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search topics..."
                value={filter.search || ''}
                onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                className="pl-10"
              />
            </div>
            
            <Select value={filter.status || ''} onValueChange={(value) => setFilter({ ...filter, status: value || undefined })}>
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="answered">Answered</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filter.priority || ''} onValueChange={(value) => setFilter({ ...filter, priority: value || undefined })}>
              <SelectTrigger>
                <SelectValue placeholder="All Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Priority</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filter.nationality || ''} onValueChange={(value) => setFilter({ ...filter, nationality: value || undefined })}>
              <SelectTrigger>
                <SelectValue placeholder="All Countries" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Countries</SelectItem>
                {uniqueNationalities.map(nationality => (
                  <SelectItem key={nationality} value={nationality}>
                    {nationality}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={`${sortBy}-${sortOrder}`} onValueChange={(value) => {
              const [field, order] = value.split('-')
              setSortBy(field)
              setSortOrder(order as 'asc' | 'desc')
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created_at-desc">Newest First</SelectItem>
                <SelectItem value="created_at-asc">Oldest First</SelectItem>
                <SelectItem value="title-asc">Title A-Z</SelectItem>
                <SelectItem value="title-desc">Title Z-A</SelectItem>
                <SelectItem value="priority-desc">High Priority First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedTopics.length > 0 && (
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {selectedTopics.length} topic(s) selected
              </span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('mark-answered')}>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark Answered
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkAction('mark-closed')}>
                  <Archive className="h-4 w-4 mr-2" />
                  Close Topics
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleBulkAction('delete')}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Topics Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Q&A Topics ({filteredTopics.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedTopics.length === filteredTopics.length && filteredTopics.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>User Info</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Replies</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTopics.map((topic) => (
                <TableRow key={topic.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <Checkbox
                      checked={selectedTopics.includes(topic.id)}
                      onCheckedChange={(checked) => handleSelectTopic(topic.id, checked as boolean)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </TableCell>
                  <TableCell onClick={() => onTopicSelect(topic)}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium line-clamp-1">{topic.title}</h4>
                        {topic.is_featured && (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {topic.content}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell onClick={() => onTopicSelect(topic)}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <User className="h-3 w-3" />
                        {topic.your_name}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {topic.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Globe className="h-3 w-3" />
                        {topic.nationality}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell onClick={() => onTopicSelect(topic)}>
                    <Badge className={getStatusColor(topic.status)}>
                      {getStatusIcon(topic.status)}
                      <span className="ml-1">{topic.status}</span>
                    </Badge>
                  </TableCell>
                  <TableCell onClick={() => onTopicSelect(topic)}>
                    <Badge className={getPriorityColor(topic.priority)}>
                      {topic.priority}
                    </Badge>
                  </TableCell>
                  <TableCell onClick={() => onTopicSelect(topic)}>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{topic.reply_count || 0}</span>
                    </div>
                  </TableCell>
                  <TableCell onClick={() => onTopicSelect(topic)}>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {new Date(topic.created_at).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onTopicSelect(topic)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Star className="h-4 w-4 mr-2" />
                          Feature Topic
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredTopics.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No topics found</h3>
              <p className="text-muted-foreground">
                {filter.search || filter.status || filter.priority || filter.nationality
                  ? 'Try adjusting your filters to see more results.'
                  : 'No Q&A topics have been submitted yet.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
