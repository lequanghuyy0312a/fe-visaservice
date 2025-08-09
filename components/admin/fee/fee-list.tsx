"use client";

import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, Filter, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { VisaServicePrice, VISA_TYPE_OPTIONS, PROCESSING_TIME_OPTIONS } from '@/lib/types';

interface FeeListProps {
  fees: VisaServicePrice[];
  onEdit: (fee: VisaServicePrice) => void;
  onDelete: (id: number) => void;
  onView: (fee: VisaServicePrice) => void;
  onAdd: () => void;
}

export default function FeeList({ fees, onEdit, onDelete, onView, onAdd }: FeeListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [visaTypeFilter, setVisaTypeFilter] = useState<string>('all');

  const filteredFees = fees.filter(fee => {
    const matchesSearch = 
      fee.note.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fee.processing_time_option.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && fee.status === 1) ||
      (statusFilter === 'inactive' && fee.status === 0);
    
    const matchesVisaType = visaTypeFilter === 'all' || 
      fee.visa_type.toString() === visaTypeFilter;

    return matchesSearch && matchesStatus && matchesVisaType;
  });

  const getVisaTypeName = (visaType: number) => {
    const type = VISA_TYPE_OPTIONS.find(t => t.id === visaType);
    return type ? type.name : `Type ${visaType}`;
  };

  const getProcessingTimeName = (option: string) => {
    const time = PROCESSING_TIME_OPTIONS.find(t => t.code === option);
    return time ? time.name : option;
  };

  const getStatusBadge = (status: number) => {
    return status === 1 ? (
      <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-200">
        Active
      </Badge>
    ) : (
      <Badge variant="secondary" className="bg-red-100 text-red-800 hover:bg-red-200">
        Inactive
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Main Card */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Visa Service Fees ({fees.length})
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Manage visa service pricing and fees
              </p>
            </div>
            <Button onClick={onAdd} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add New Fee
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by note or processing time..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={visaTypeFilter} onValueChange={setVisaTypeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by visa type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Visa Types</SelectItem>
                {VISA_TYPE_OPTIONS.map((type) => (
                  <SelectItem key={type.id} value={type.id.toString()}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Fee List ({filteredFees.length})</h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Filter className="h-4 w-4" />
              {filteredFees.length} of {fees.length} fees
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Visa Type</TableHead>
                  <TableHead>Processing Time</TableHead>
                  <TableHead>Service Fee</TableHead>
                  <TableHead>Government Fee</TableHead>
                  <TableHead>Total Fee</TableHead>
                  <TableHead>Note</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                      No fees found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredFees.map((fee) => (
                    <TableRow key={fee.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell className="font-medium">#{fee.id}</TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {getVisaTypeName(fee.visa_type)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {getProcessingTimeName(fee.processing_time_option)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-blue-600">
                          ${fee.service_fee_usd.toFixed(2)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-green-600">
                          ${fee.government_fee_usd.toFixed(2)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-bold text-purple-600">
                          ${(fee.service_fee_usd + fee.government_fee_usd).toFixed(2)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-32 truncate text-sm text-gray-600">
                          {fee.note || 'No note'}
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(fee.status)}
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {new Date(fee.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onView(fee)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onEdit(fee)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => onDelete(fee.id)}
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
    </div>
  );
}
