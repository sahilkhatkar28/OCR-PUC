import { useState } from 'react';
import { Calendar, Filter, FileText, Image as ImageIcon, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import './styles.css';

interface HistoryItem {
  id: string;
  name: string;
  type: 'document' | 'image';
  action: 'uploaded' | 'processed' | 'deleted' | 'downloaded';
  date: string;
  time: string;
  status: 'success' | 'failed' | 'pending';
  size?: string;
}

export default function History() {
  const [filterPeriod, setFilterPeriod] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  // Mock data - grouped by date
  const historyData: HistoryItem[] = [
    {
      id: '1',
      name: 'Invoice_2024_January.pdf',
      type: 'document',
      action: 'processed',
      date: '2024-01-15',
      time: '14:30',
      status: 'success',
      size: '2.4 MB',
    },
    {
      id: '2',
      name: 'receipt_001.jpg',
      type: 'image',
      action: 'uploaded',
      date: '2024-01-15',
      time: '13:15',
      status: 'success',
      size: '1.8 MB',
    },
    {
      id: '3',
      name: 'Contract_Agreement.docx',
      type: 'document',
      action: 'processed',
      date: '2024-01-14',
      time: '16:45',
      status: 'success',
    },
    {
      id: '4',
      name: 'document_scan.png',
      type: 'image',
      action: 'processed',
      date: '2024-01-14',
      time: '11:20',
      status: 'failed',
    },
    {
      id: '5',
      name: 'Report_Q4_2023.pdf',
      type: 'document',
      action: 'downloaded',
      date: '2024-01-13',
      time: '09:30',
      status: 'success',
    },
    {
      id: '6',
      name: 'invoice_2024.jpg',
      type: 'image',
      action: 'deleted',
      date: '2024-01-12',
      time: '15:00',
      status: 'success',
    },
  ];

  const groupedHistory = historyData.reduce((acc, item) => {
    if (!acc[item.date]) {
      acc[item.date] = [];
    }
    acc[item.date].push(item);
    return acc;
  }, {} as Record<string, HistoryItem[]>);

  const getStatusBadge = (status: HistoryItem['status']) => {
    switch (status) {
      case 'success':
        return <Badge className="bg-green-500">Success</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      default:
        return null;
    }
  };

  const getActionIcon = (action: HistoryItem['action']) => {
    switch (action) {
      case 'uploaded':
        return '📤';
      case 'processed':
        return '⚙️';
      case 'deleted':
        return '🗑️';
      case 'downloaded':
        return '⬇️';
      default:
        return '📄';
    }
  };

  return (
    <div className="history-page space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">History</h1>
          <p className="text-muted-foreground">
            View all your OCR processing history and activities
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={filterPeriod} onValueChange={setFilterPeriod}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="document">Documents</SelectItem>
              <SelectItem value="image">Images</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="timeline" className="space-y-6">
        <TabsList>
          <TabsTrigger value="timeline">Timeline View</TabsTrigger>
          <TabsTrigger value="table">Table View</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="space-y-6">
          {Object.entries(groupedHistory).map(([date, items]) => (
            <Card key={date}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 rounded-lg border p-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex-shrink-0">
                        {item.type === 'document' ? (
                          <FileText className="h-5 w-5 text-primary" />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-lg">{getActionIcon(item.action)}</span>
                              <p className="font-medium">{item.name}</p>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="capitalize">{item.action}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {item.time}
                              </span>
                              {item.size && (
                                <>
                                  <span>•</span>
                                  <span>{item.size}</span>
                                </>
                              )}
                            </div>
                          </div>
                          {getStatusBadge(item.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="table">
          <Card>
            <CardHeader>
              <CardTitle>Activity History</CardTitle>
              <CardDescription>
                Complete list of all activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {historyData.map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors cursor-pointer">
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">{item.date}</span>
                            <span className="text-xs text-muted-foreground">{item.time}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {item.type}
                          </Badge>
                        </TableCell>
                        <TableCell className="capitalize">{item.action}</TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

