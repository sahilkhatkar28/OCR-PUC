import { useState } from 'react';
import { Image as ImageIcon, Search, Grid3x3, List, Download, Trash2, Eye } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import './styles.css';

interface ImageItem {
  id: string;
  name: string;
  url: string;
  size: string;
  date: string;
  status: 'processed' | 'processing' | 'failed';
  extractedText?: string;
}

export default function Images() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Mock data
  const images: ImageItem[] = [
    {
      id: '1',
      name: 'receipt_001.jpg',
      url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
      size: '2.1 MB',
      date: '2024-01-15',
      status: 'processed',
      extractedText: 'Extracted text from receipt...',
    },
    {
      id: '2',
      name: 'document_scan.png',
      url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',
      size: '1.8 MB',
      date: '2024-01-14',
      status: 'processed',
    },
    {
      id: '3',
      name: 'invoice_2024.jpg',
      url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400',
      size: '3.2 MB',
      date: '2024-01-13',
      status: 'processing',
    },
    {
      id: '4',
      name: 'letter_scan.png',
      url: 'https://images.unsplash.com/photo-1542435503-956c469947f6?w=400',
      size: '1.5 MB',
      date: '2024-01-12',
      status: 'processed',
    },
    {
      id: '5',
      name: 'form_filled.jpg',
      url: 'https://images.unsplash.com/photo-1450101499163-c8844366a6c7?w=400',
      size: '2.8 MB',
      date: '2024-01-11',
      status: 'processed',
    },
    {
      id: '6',
      name: 'contract_page1.png',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      size: '4.1 MB',
      date: '2024-01-10',
      status: 'failed',
    },
  ];

  const filteredImages = images.filter((img) =>
    img.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: ImageItem['status']) => {
    switch (status) {
      case 'processed':
        return <Badge className="bg-green-500">Processed</Badge>;
      case 'processing':
        return <Badge variant="secondary">Processing</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="images-page space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Images</h1>
          <p className="text-muted-foreground">
            View and manage all your processed images
          </p>
        </div>
        <Button>
          <ImageIcon className="mr-2 h-4 w-4" />
          Upload Image
        </Button>
      </div>

      {/* Search and View Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search images..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <ToggleGroup type="single" value={viewMode} onValueChange={(v) => v && setViewMode(v as 'grid' | 'list')}>
              <ToggleGroupItem value="grid" aria-label="Grid view">
                <Grid3x3 className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label="List view">
                <List className="h-4 w-4" />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardContent>
      </Card>

      {/* Images Display */}
      <Card>
        <CardHeader>
          <CardTitle>All Images</CardTitle>
          <CardDescription>
            {filteredImages.length} image{filteredImages.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredImages.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No images found</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="images-grid">
              {filteredImages.map((image) => (
                <Card key={image.id} className="overflow-hidden hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-200 cursor-pointer">
                  <AspectRatio ratio={4 / 3}>
                    <img
                      src={image.url}
                      alt={image.name}
                      className="w-full h-full object-cover"
                    />
                  </AspectRatio>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{image.name}</p>
                        <p className="text-xs text-muted-foreground">{image.date}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <span className="sr-only">More options</span>
                            <span>⋯</span>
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
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{image.size}</span>
                      {getStatusBadge(image.status)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="flex items-center gap-4 rounded-lg border p-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-200 cursor-pointer"
                >
                  <div className="relative h-16 w-16 flex-shrink-0 rounded overflow-hidden">
                    <img
                      src={image.url}
                      alt={image.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{image.name}</p>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>{image.size}</span>
                      <span>•</span>
                      <span>{image.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(image.status)}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <span className="sr-only">More options</span>
                          <span>⋯</span>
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
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

