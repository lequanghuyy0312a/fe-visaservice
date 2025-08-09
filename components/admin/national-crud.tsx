"use client";

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { National, NotifyContent } from '@/lib/types';

export default function NationalCRUD() {
  const [nationals, setNationals] = useState<National[]>([]);
  const [notifyContents, setNotifyContents] = useState<NotifyContent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<National | null>(null);
  const [formData, setFormData] = useState({
    national: '',
    notify_id: '',
    expiration_date: '',
    status: 1
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockNationals: National[] = [
      {
        id: 1,
        national: 'United States',
        notify_id: 1,
        expiration_date: '2024-12-31',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        status: 1
      },
      {
        id: 2,
        national: 'United Kingdom',
        notify_id: 2,
        expiration_date: '2024-11-30',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        status: 1
      },
      {
        id: 3,
        national: 'Germany',
        notify_id: 1,
        expiration_date: '2024-10-15',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        status: 1
      },
      {
        id: 4,
        national: 'France',
        notify_id: 2,
        expiration_date: '2024-09-30',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        status: 0
      },
      {
        id: 5,
        national: 'Japan',
        notify_id: 1,
        expiration_date: '2024-08-20',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        status: 1
      }
    ];

    const mockNotifyContents: NotifyContent[] = [
      {
        id: 1,
        content: 'Standard visa processing notification',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        status: 1
      },
      {
        id: 2,
        content: 'Express visa processing notification',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        status: 1
      }
    ];

    setNationals(mockNationals);
    setNotifyContents(mockNotifyContents);
  }, []);

  const filteredNationals = nationals.filter(national =>
    national.national.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      national: '',
      notify_id: '',
      expiration_date: '',
      status: 1
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (item: National) => {
    setEditingItem(item);
    setFormData({
      national: item.national,
      notify_id: item.notify_id.toString(),
      expiration_date: item.expiration_date,
      status: item.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setNationals(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingItem) {
      // Update existing item
      setNationals(prev => prev.map(item => 
        item.id === editingItem.id 
          ? {
              ...item,
              national: formData.national,
              notify_id: parseInt(formData.notify_id),
              expiration_date: formData.expiration_date,
              status: formData.status,
              updated_at: new Date().toISOString()
            }
          : item
      ));
    } else {
      // Add new item
      const newItem: National = {
        id: Math.max(...nationals.map(n => n.id)) + 1,
        national: formData.national,
        notify_id: parseInt(formData.notify_id),
        expiration_date: formData.expiration_date,
        status: formData.status,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      setNationals(prev => [...prev, newItem]);
    }
    
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">National Management</CardTitle>
          <CardDescription>
            Manage nationality information and associated notifications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search nationals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-64"
              />
            </div>
            <Button onClick={handleAdd} className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add National
            </Button>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>National</TableHead>
                  <TableHead>Notify ID</TableHead>
                  <TableHead>Expiration Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredNationals.map((national) => (
                  <TableRow key={national.id}>
                    <TableCell>{national.id}</TableCell>
                    <TableCell className="font-medium">{national.national}</TableCell>
                    <TableCell>{national.notify_id}</TableCell>
                    <TableCell>{national.expiration_date}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        national.status === 1 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {national.status === 1 ? 'Active' : 'Inactive'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(national)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(national.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredNationals.map((national) => (
              <Card key={national.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium text-lg">{national.national}</h3>
                      <p className="text-sm text-gray-500">ID: {national.id}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(national)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDelete(national.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Notify ID:</span>
                      <span>{national.notify_id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Expiration:</span>
                      <span>{national.expiration_date}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        national.status === 1 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {national.status === 1 ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredNationals.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No nationals found matching your search.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[95vw] max-w-md mx-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit National' : 'Add New National'}
            </DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update the national information' : 'Enter the details for the new national'}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit}>
            <ScrollArea className="max-h-[60vh] px-1">
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="national">National</Label>
                  <Input
                    id="national"
                    value={formData.national}
                    onChange={(e) => setFormData(prev => ({ ...prev, national: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="notify_id">Notify Content</Label>
                  <Select
                    value={formData.notify_id}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, notify_id: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select notify content" />
                    </SelectTrigger>
                    <SelectContent>
                      {notifyContents.map((content) => (
                        <SelectItem key={content.id} value={content.id.toString()}>
                          {content.content}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="expiration_date">Expiration Date</Label>
                  <Input
                    id="expiration_date"
                    type="date"
                    value={formData.expiration_date}
                    onChange={(e) => setFormData(prev => ({ ...prev, expiration_date: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status.toString()}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, status: parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Active</SelectItem>
                      <SelectItem value="0">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </ScrollArea>
            
            <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="w-full sm:w-auto">
                Cancel
              </Button>
              <Button type="submit" className="w-full sm:w-auto">
                {editingItem ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
