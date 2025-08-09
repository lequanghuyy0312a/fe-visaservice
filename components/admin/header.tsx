"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, Moon, Sun, User, Settings, LogOut, Upload, Download, Search, Shield, Activity, Database, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuth } from '@/lib/auth';
import { useTheme } from '@/lib/theme';
import PasswordConfirmationDialog from './password-confirmation-dialog';
import ImportExportDialog from './import-export-dialog';


export default function AdminHeader() {
  const [searchQuery, setSearchQuery] = useState('');
    const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showImportExportDialog, setShowImportExportDialog] = useState(false);
    const [pendingAction, setPendingAction] = useState<'import' | 'export' | null>(null);
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };
  const handleImportExport = (action: 'import' | 'export') => {
    setPendingAction(action);
    setShowPasswordDialog(true);
  };

  const handlePasswordConfirm = () => {
    setShowPasswordDialog(false);
    if (pendingAction) {
      setShowImportExportDialog(true);
    }
  };

  const handleImportExportClose = () => {
    setShowImportExportDialog(false);
    setPendingAction(null);
  };

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
  <div className="flex h-14 items-center px-4 gap-4">
    {/* Sidebar Toggle */}
    <SidebarTrigger className="h-8 w-8" />

    {/* Search Bar */}
    <div className="flex-1 max-w-md">
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 h-9 bg-muted/50 border-0 focus-visible:ring-1"
        />
      </form>
    </div>

    {/* Right Actions */}
    <div className="flex items-center gap-2 ml-auto">
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleTheme}
        className="h-8 w-8 px-0"
      >
        {theme === 'dark' ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )}
      </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative h-8 w-8 px-0">
                <Bell className="h-4 w-4" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]"
                >
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">New visa application</p>
                  <p className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">System update completed</p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">New user registered</p>
                  <p className="text-xs text-muted-foreground">3 hours ago</p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full px-0">
                <div className="h-7 w-7 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="h-3 w-3 text-white" />
                </div>
              </Button>
            </DropdownMenuTrigger>
          
   
          <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Change Password
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data Management
                </DropdownMenuLabel>
                
                <DropdownMenuItem onClick={() => handleImportExport('import')}>
                  <Upload className="mr-2 h-4 w-4 text-blue-500" />
                  Import Data
                </DropdownMenuItem>
                
                <DropdownMenuItem onClick={() => handleImportExport('export')}>
                  <Download className="mr-2 h-4 w-4 text-green-500" />
                  Export Data
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 dark:text-red-400">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
     {/* Password Confirmation Dialog */}
      <PasswordConfirmationDialog
        isOpen={showPasswordDialog}
        onClose={() => {
          setShowPasswordDialog(false);
          setPendingAction(null);
        }}
        onConfirm={handlePasswordConfirm}
        title="Security Verification"
        description={`Please confirm your password to ${pendingAction} data. This action requires administrator privileges.`}
      />

      {/* Import/Export Dialog */}
      {pendingAction && (
        <ImportExportDialog
          isOpen={showImportExportDialog}
          onClose={handleImportExportClose}
          type={pendingAction}
        />
      )}
    </>
  );
}
