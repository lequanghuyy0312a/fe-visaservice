'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Search, Plus, MoreHorizontal, Eye, Edit, Trash2, Download, Users, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { ExpeditePendingEvisa, ExpeditePendingEvisaStats, PROCESSING_TIMES } from '@/lib/types';
import { ExpeditePendingForm } from './expedite-pending-form';
import { ExpeditePendingPreview } from './expedite-pending-preview';

interface ExpeditePendingListProps {
  applications: ExpeditePendingEvisa[];
  stats: ExpeditePendingEvisaStats;
  onAdd: (application: Omit<ExpeditePendingEvisa, 'id' | 'created_at' | 'updated_at'>) => void;
  onEdit: (id: number, application: Partial<ExpeditePendingEvisa>) => void;
  onDelete: (id: number) => void;
  onDownloadPDF: (id: number) => void;
}

export function ExpeditePendingList({
  applications,
  stats,
  onAdd,
  onEdit,
  onDelete,
  onDownloadPDF
}: ExpeditePendingListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [processingTimeFilter, setProcessingTimeFilter] = useState<string>('all');
  const [filteredApplications, setFilteredApplications] = useState(applications);
  const [selectedApplication, setSelectedApplication] = useState<ExpeditePendingEvisa | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    let filtered = applications;

    if (searchTerm) {
      filtered = filtered.filter(app =>
        app.contact_customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.contact_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.contact_phone_number.includes(searchTerm) ||
        app.entry_port.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(app => app.status === statusFilter);
    }

    if (processingTimeFilter !== 'all') {
      filtered = filtered.filter(app => app.processing_time_id.toString() === processingTimeFilter);
    }

    setFilteredApplications(filtered);
  }, [applications, searchTerm, statusFilter, processingTimeFilter]);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: 'Pending', variant: 'secondary' as const, icon: Clock },
      processing: { label: 'Processing', variant: 'default' as const, icon: AlertCircle },
      completed: { label: 'Completed', variant: 'default' as const, icon: CheckCircle },
      cancelled: { label: 'Cancelled', variant: 'destructive' as const, icon: XCircle }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const getProcessingTimeName = (id: number) => {
    return PROCESSING_TIMES.find(pt => pt.id === id)?.name || 'Unknown';
  };

  const handleAdd = () => {
    setSelectedApplication(null);
    setIsFormOpen(true);
  };

  const handleEdit = (application: ExpeditePendingEvisa) => {
    setSelectedApplication(application);
    setIsFormOpen(true);
  };

  const handlePreview = (application: ExpeditePendingEvisa) => {
    setSelectedApplication(application);
    setIsPreviewOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    if (selectedApplication) {
      onEdit(selectedApplication.id, data);
    } else {
      onAdd(data);
    }
    setIsFormOpen(false);
    setSelectedApplication(null);
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_applications}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total_persons} total persons
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending_applications}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <AlertCircle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.processing_applications}</div>
            <p className="text-xs text-muted-foreground">
              Currently processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completed_applications}</div>
            <p className="text-xs text-muted-foreground">
              Avg: {stats.avg_processing_time}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle>Expedite Pending E-Visa Applications</CardTitle>
            <Button onClick={handleAdd} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Application
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search by name, email, phone, or entry port..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={processingTimeFilter} onValueChange={setProcessingTimeFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by processing time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Processing Times</SelectItem>
                {PROCESSING_TIMES.map((pt) => (
                  <SelectItem key={pt.id} value={pt.id.toString()}>
                    {pt.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Applications Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application ID</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Persons</TableHead>
                  <TableHead>Entry Port</TableHead>
                  <TableHead>Processing Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                      No applications found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredApplications.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell className="font-medium">#{application.id}</TableCell>
                      <TableCell>{application.contact_customer_name}</TableCell>
                      <TableCell>{application.contact_email}</TableCell>
                      <TableCell>{application.contact_phone_number}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {application.number_person} {application.number_person === 1 ? 'person' : 'people'}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate" title={application.entry_port}>
                        {application.entry_port}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {getProcessingTimeName(application.processing_time_id)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(application.status || 'pending')}
                      </TableCell>
                      <TableCell>
                        {new Date(application.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handlePreview(application)}>
                              <Eye className="mr-2 h-4 w-4" />
                              Preview
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(application)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onDownloadPDF(application.id)}>
                              <Download className="mr-2 h-4 w-4" />
                              Download PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => onDelete(application.id)}
                              className="text-red-600"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedApplication ? 'Edit Application' : 'Add New Application'}
            </DialogTitle>
          </DialogHeader>
          <ExpeditePendingForm
            application={selectedApplication}
            onSubmit={handleFormSubmit}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Application Preview</DialogTitle>
          </DialogHeader>
          {selectedApplication && (
            <ExpeditePendingPreview
              application={selectedApplication}
              onDownloadPDF={() => onDownloadPDF(selectedApplication.id)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
