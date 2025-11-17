import { useState } from 'react';
import { Folder, FolderOpen, Plus, Search, MoreVertical, Trash2, Edit, FileText, Image as ImageIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input as DialogInput } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import './styles.css';

interface FolderItem {
  id: string;
  name: string;
  documentCount: number;
  imageCount: number;
  lastModified: string;
  color?: string;
}

interface FolderContent {
  id: string;
  name: string;
  type: 'document' | 'image';
  size: string;
  date: string;
}

export default function Folders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [newFolderName, setNewFolderName] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Mock data
  const folders: FolderItem[] = [
    {
      id: '1',
      name: 'Invoices',
      documentCount: 12,
      imageCount: 5,
      lastModified: '2024-01-15',
      color: 'bg-blue-500',
    },
    {
      id: '2',
      name: 'Receipts',
      documentCount: 8,
      imageCount: 15,
      lastModified: '2024-01-14',
      color: 'bg-green-500',
    },
    {
      id: '3',
      name: 'Contracts',
      documentCount: 6,
      imageCount: 2,
      lastModified: '2024-01-13',
      color: 'bg-purple-500',
    },
    {
      id: '4',
      name: 'Reports',
      documentCount: 20,
      imageCount: 3,
      lastModified: '2024-01-12',
      color: 'bg-orange-500',
    },
    {
      id: '5',
      name: 'Personal',
      documentCount: 4,
      imageCount: 8,
      lastModified: '2024-01-11',
      color: 'bg-pink-500',
    },
  ];

  const folderContents: Record<string, FolderContent[]> = {
    '1': [
      { id: '1-1', name: 'Invoice_Jan_2024.pdf', type: 'document', size: '2.4 MB', date: '2024-01-15' },
      { id: '1-2', name: 'Invoice_Dec_2023.pdf', type: 'document', size: '1.8 MB', date: '2024-01-10' },
      { id: '1-3', name: 'invoice_scan.jpg', type: 'image', size: '1.2 MB', date: '2024-01-08' },
    ],
    '2': [
      { id: '2-1', name: 'receipt_001.jpg', type: 'image', size: '856 KB', date: '2024-01-14' },
      { id: '2-2', name: 'receipt_002.jpg', type: 'image', size: '1.1 MB', date: '2024-01-13' },
    ],
  };

  const filteredFolders = folders.filter((folder) =>
    folder.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedFolderData = selectedFolder
    ? folders.find((f) => f.id === selectedFolder)
    : null;

  const selectedFolderContent = selectedFolder
    ? folderContents[selectedFolder] || []
    : [];

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      // In real app, this would create a folder via API
      console.log('Creating folder:', newFolderName);
      setNewFolderName('');
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="folders-page space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Folders</h1>
          <p className="text-muted-foreground">
            Organize your documents and images into folders
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Folder
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Folder</DialogTitle>
              <DialogDescription>
                Enter a name for your new folder
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="folder-name">Folder Name</Label>
                <DialogInput
                  id="folder-name"
                  placeholder="e.g., Invoices 2024"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateFolder}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search folders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {!selectedFolder ? (
        /* Folders Grid */
        <Card>
          <CardHeader>
            <CardTitle>All Folders</CardTitle>
            <CardDescription>
              {filteredFolders.length} folder{filteredFolders.length !== 1 ? 's' : ''} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredFolders.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Folder className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No folders found</p>
              </div>
            ) : (
              <div className="folders-grid">
                {filteredFolders.map((folder) => (
                  <Card
                    key={folder.id}
                    className="cursor-pointer hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800 hover:-translate-y-1 transition-all duration-200"
                    onClick={() => setSelectedFolder(folder.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`${folder.color || 'bg-primary'} p-3 rounded-lg`}>
                          <FolderOpen className="h-6 w-6 text-white" />
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Rename
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{folder.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          {folder.documentCount}
                        </span>
                        <span className="flex items-center gap-1">
                          <ImageIcon className="h-3 w-3" />
                          {folder.imageCount}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Modified {folder.lastModified}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        /* Folder Contents */
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedFolder(null)}
                  >
                    ←
                  </Button>
                  <div>
                    <CardTitle>{selectedFolderData?.name}</CardTitle>
                    <CardDescription>
                      {selectedFolderContent.length} item{selectedFolderContent.length !== 1 ? 's' : ''}
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {selectedFolderContent.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Folder className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>This folder is empty</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {selectedFolderContent.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-lg border p-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex-shrink-0">
                        {item.type === 'document' ? (
                          <FileText className="h-5 w-5 text-primary" />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{item.name}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>{item.size}</span>
                          <span>•</span>
                          <span>{item.date}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {item.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

