"use client";

import { useState } from 'react';
import { Upload, Download, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

interface ImportExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'import' | 'export';
}

export default function ImportExportDialog({
  isOpen,
  onClose,
  type
}: ImportExportDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
    details?: string;
  } | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setResult(null);
    }
  };

  const handleImport = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setProgress(0);

    // Simulate import process
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setResult({
            success: true,
            message: 'Data imported successfully!',
            details: `Imported ${Math.floor(Math.random() * 1000)} records from ${selectedFile.name}`
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleExport = async (format: string) => {
    setIsProcessing(true);
    setProgress(0);

    // Simulate export process
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          
          // Create and download file
          const data = `Sample data for ${format} export`;
          const blob = new Blob([data], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `export_${Date.now()}.${format.toLowerCase()}`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          setResult({
            success: true,
            message: 'Data exported successfully!',
            details: `Downloaded export_${Date.now()}.${format.toLowerCase()}`
          });
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const resetDialog = () => {
    setSelectedFile(null);
    setIsProcessing(false);
    setProgress(0);
    setResult(null);
  };

  const handleClose = () => {
    resetDialog();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {type === 'import' ? (
              <Upload className="h-5 w-5 text-blue-500" />
            ) : (
              <Download className="h-5 w-5 text-green-500" />
            )}
            {type === 'import' ? 'Import Data' : 'Export Data'}
          </DialogTitle>
          <DialogDescription>
            {type === 'import' 
              ? 'Upload a file to import data into the system'
              : 'Download data from the system in various formats'
            }
          </DialogDescription>
        </DialogHeader>

        {type === 'import' ? (
          <div className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6">
              <div className="text-center">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900 dark:text-white">
                      {selectedFile ? selectedFile.name : 'Choose a file to upload'}
                    </span>
                    <span className="mt-1 block text-xs text-gray-500">
                      Supported formats: CSV, JSON, XML (Max 10MB)
                    </span>
                  </label>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    accept=".csv,.json,.xml"
                    onChange={handleFileSelect}
                  />
                </div>
                <div className="mt-4">
                  <Button
                    onClick={() => document.getElementById('file-upload')?.click()}
                    variant="outline"
                  >
                    Select File
                  </Button>
                </div>
              </div>
            </div>

            {selectedFile && (
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">{selectedFile.name}</span>
                  <span className="text-xs text-gray-500">
                    ({(selectedFile.size / 1024).toFixed(1)} KB)
                  </span>
                </div>
              </div>
            )}

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Importing data...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="w-full" />
              </div>
            )}

            {result && (
              <div className={`p-4 rounded-lg ${
                result.success 
                  ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                  : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200'
              }`}>
                <div className="flex items-center gap-2">
                  {result.success ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                  <span className="font-medium">{result.message}</span>
                </div>
                {result.details && (
                  <p className="text-sm mt-1 opacity-80">{result.details}</p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button 
                onClick={handleImport} 
                disabled={!selectedFile || isProcessing}
              >
                {isProcessing ? 'Importing...' : 'Import Data'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <Tabs defaultValue="csv" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="csv">CSV</TabsTrigger>
                <TabsTrigger value="json">JSON</TabsTrigger>
                <TabsTrigger value="xml">XML</TabsTrigger>
              </TabsList>
              
              <TabsContent value="csv" className="space-y-4">
                <div className="text-center p-6 border rounded-lg">
                  <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="font-medium mb-2">Export as CSV</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Download data in comma-separated values format
                  </p>
                  <Button onClick={() => handleExport('CSV')} disabled={isProcessing}>
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="json" className="space-y-4">
                <div className="text-center p-6 border rounded-lg">
                  <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="font-medium mb-2">Export as JSON</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Download data in JavaScript Object Notation format
                  </p>
                  <Button onClick={() => handleExport('JSON')} disabled={isProcessing}>
                    <Download className="h-4 w-4 mr-2" />
                    Export JSON
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="xml" className="space-y-4">
                <div className="text-center p-6 border rounded-lg">
                  <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="font-medium mb-2">Export as XML</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Download data in Extensible Markup Language format
                  </p>
                  <Button onClick={() => handleExport('XML')} disabled={isProcessing}>
                    <Download className="h-4 w-4 mr-2" />
                    Export XML
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Preparing export...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="w-full" />
              </div>
            )}

            {result && (
              <div className={`p-4 rounded-lg ${
                result.success 
                  ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                  : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200'
              }`}>
                <div className="flex items-center gap-2">
                  {result.success ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                  <span className="font-medium">{result.message}</span>
                </div>
                {result.details && (
                  <p className="text-sm mt-1 opacity-80">{result.details}</p>
                )}
              </div>
            )}

            <div className="flex justify-end">
              <Button variant="outline" onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
