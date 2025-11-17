import { useState } from 'react';
import { FileText, Search, Filter, Download, Trash2, Eye, MoreVertical } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import './styles.css';

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
  status: 'processed' | 'processing' | 'failed';
  extractedText?: string;
}

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  // Mock data
  const documents: Document[] = [
    {
      id: '1',
      name: 'Invoice_2024_January.pdf',
      type: 'PDF',
      size: '2.4 MB',
      date: '2024-01-15',
      status: 'processed',
      extractedText: 'Sample extracted text...',
    },
    {
      id: '2',
      name: 'Contract_Agreement.docx',
      type: 'DOCX',
      size: '1.8 MB',
      date: '2024-01-14',
      status: 'processed',
    },
    {
      id: '3',
      name: 'Receipt_Store_123.pdf',
      type: 'PDF',
      size: '456 KB',
      date: '2024-01-13',
      status: 'processing',
    },
    {
      id: '4',
      name: 'Report_Q4_2023.pdf',
      type: 'PDF',
      size: '5.2 MB',
      date: '2024-01-12',
      status: 'processed',
    },
    {
      id: '5',
      name: 'Letter_Official.docx',
      type: 'DOCX',
      size: '892 KB',
      date: '2024-01-11',
      status: 'failed',
    },
  ];

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || doc.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: Document['status']) => {
    switch (status) {
      case 'processed':
        return (
          <Badge className="!bg-green-600 !text-white !border-green-700 dark:!bg-green-500 dark:!text-white dark:!border-green-400">
            Processed
          </Badge>
        );
      case 'processing':
        return (
          <Badge className="!bg-amber-500 !text-white !border-amber-600 dark:!bg-amber-600 dark:!text-white dark:!border-amber-500">
            Processing
          </Badge>
        );
      case 'failed':
        return (
          <Badge className="!bg-red-600 !text-white !border-red-700 dark:!bg-red-500 dark:!text-white dark:!border-red-400">
            Failed
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="documents-page space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">
            Manage and view all your processed documents
          </p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="docx">DOCX</SelectItem>
                <SelectItem value="doc">DOC</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Documents</CardTitle>
          <CardDescription>
            {filteredDocuments.length} document{filteredDocuments.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No documents found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDocuments.map((doc) => (
                    <TableRow key={doc.id} className="transition-colors cursor-pointer">
                      <TableCell className="font-medium text-foreground">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="truncate max-w-[200px] text-foreground">{doc.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-foreground">{doc.type}</TableCell>
                      <TableCell className="text-foreground">{doc.size}</TableCell>
                      <TableCell className="text-foreground">{doc.date}</TableCell>
                      <TableCell className="text-foreground">{getStatusBadge(doc.status)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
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

