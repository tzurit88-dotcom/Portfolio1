import React, { useState, useEffect, useRef } from 'react';
import { 
  Folder, 
  FileText, 
  Image as ImageIcon, 
  File, 
  Search, 
  Plus, 
  Trash2, 
  ExternalLink, 
  UploadCloud, 
  LogOut, 
  ArrowLeft, 
  Loader2, 
  Check, 
  ChevronRight, 
  Grid, 
  List,
  Info
} from 'lucide-react';
import { googleSignIn, initAuth, logout } from '../lib/driveAuth';

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  webViewLink?: string;
  iconLink?: string;
  createdTime?: string;
  thumbnailLink?: string;
}

export default function DriveSpace({ onBack }: { onBack: () => void }) {
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // File explorer states
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [isFetchingFiles, setIsFetchingFiles] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'folder' | 'document' | 'image' | 'video'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFile, setSelectedFile] = useState<DriveFile | null>(null);

  // Creation & Upload states
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string>('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Notifications
  const [notify, setNotify] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const triggerNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotify({ message, type });
    setTimeout(() => setNotify(null), 4000);
  };

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        setAuthRequired(false);
        setLoading(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setAuthRequired(true);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Fetch Files
  const fetchFiles = async () => {
    if (!token) return;
    setIsFetchingFiles(true);
    try {
      // Build q parameter for filters
      let qParts = ['trashed = false'];
      
      if (searchQuery.trim() !== '') {
        // Escape single quotes for safety
        const sanitizedSearch = searchQuery.replace(/'/g, "\\'");
        qParts.push(`name contains '${sanitizedSearch}'`);
      }

      if (filterType === 'folder') {
        qParts.push("mimeType = 'application/vnd.google-apps.folder'");
      } else if (filterType === 'document') {
        qParts.push("mimeType != 'application/vnd.google-apps.folder' and mimeType != 'application/vnd.google-apps.shortcut' and mimeType not contains 'image/' and mimeType not contains 'video/'");
      } else if (filterType === 'image') {
        qParts.push("mimeType contains 'image/'");
      } else if (filterType === 'video') {
        qParts.push("mimeType contains 'video/'");
      }

      const q = qParts.join(' and ');
      const response = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,mimeType,size,webViewLink,iconLink,createdTime,thumbnailLink)&orderBy=folder,name&pageSize=50`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        throw new Error('Google API responded with error');
      }

      const data = await response.json();
      setFiles(data.files || []);
    } catch (error) {
      console.error('Error fetching files:', error);
      triggerNotification('Failed to fetch file library from Google Drive', 'error');
    } finally {
      setIsFetchingFiles(false);
    }
  };

  // Refetch when token, search, or filters change
  useEffect(() => {
    if (token) {
      fetchFiles();
    }
  }, [token, filterType]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFiles();
  };

  // Sign In Handler
  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setAuthRequired(false);
        triggerNotification('Successfully linked Google Drive storage');
      }
    } catch (err) {
      console.error('Authentication process failed:', err);
      triggerNotification('Google account verification was cancelled', 'error');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Log Out Handler
  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
      setFiles([]);
      setAuthRequired(true);
      triggerNotification('Disconnected Google Drive');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Create Folder
  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim() || !token) return;

    setIsCreatingFolder(true);
    try {
      const response = await fetch('https://www.googleapis.com/drive/v3/files', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: newFolderName,
          mimeType: 'application/vnd.google-apps.folder'
        })
      });

      if (!response.ok) throw new Error('Query error');
      
      triggerNotification(`Folder "${newFolderName}" created successfully`);
      setNewFolderName('');
      setIsCreatingFolder(false);
      fetchFiles();
    } catch (err) {
      console.error('Error creating folder:', err);
      triggerNotification('Could not create folder in parent space', 'error');
    } finally {
      setIsCreatingFolder(false);
    }
  };

  // Handle File Upload
  const uploadFileToDrive = async (file: File) => {
    if (!token) return;
    setIsUploading(true);
    setUploadProgress(`Uploading ${file.name}...`);

    try {
      // 1. Post stream bytes to media endpoint
      const uploadRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=media', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': file.type || 'application/octet-stream',
        },
        body: file,
      });

      if (!uploadRes.ok) throw new Error('Binary upload failed');
      const uploadData = await uploadRes.json();
      const fileId = uploadData.id;

      // 2. PATCH metadata details like filename
      setUploadProgress('Finalizing attributes...');
      const metadataRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: file.name,
        }),
      });

      if (!metadataRes.ok) throw new Error('Metadata configuration failed');

      triggerNotification(`Uploaded ${file.name} successfully`);
      fetchFiles();
    } catch (err) {
      console.error('Error uploading file:', err);
      triggerNotification('File transfer unsuccessful', 'error');
    } finally {
      setIsUploading(false);
      setUploadProgress('');
    }
  };

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFileToDrive(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      uploadFileToDrive(e.target.files[0]);
    }
  };

  // Delete Core File with USER CONFIRMATION (Mandatory constraint)
  const handleDeleteFile = async (file: DriveFile) => {
    if (!token) return;

    // Explicit clear confirmation modal dialog matching guidelines
    const message = `Are you absolutely sure you want to permanently delete "${file.name}" from your Google Drive?\n\nThis operation cannot be undone.`;
    const confirmed = window.confirm(message);
    if (!confirmed) return;

    try {
      const response = await fetch(`https://www.googleapis.com/drive/v3/files/${file.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Delete API failed');
      
      triggerNotification(`"${file.name}" was successfully removed`);
      setSelectedFile(null);
      fetchFiles();
    } catch (error) {
      console.error('Error deleting file:', error);
      triggerNotification('Could not complete delete command', 'error');
    }
  };

  // File size formatting helper
  const formatBytes = (bytesStr?: string) => {
    if (!bytesStr) return '—';
    const bytes = parseInt(bytesStr, 10);
    if (isNaN(bytes)) return '—';
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  // Rendering Helper: File item icon
  const getFileIcon = (mimeType: string) => {
    if (mimeType === 'application/vnd.google-apps.folder') {
      return <Folder size={20} className="text-amber-500 fill-amber-500/20" />;
    }
    if (mimeType.startsWith('image/')) {
      return <ImageIcon size={20} className="text-emerald-500" />;
    }
    if (mimeType.startsWith('video/')) {
      return <FileText size={20} className="text-purple-500" />;
    }
    if (mimeType.includes('pdf') || mimeType.includes('document')) {
      return <FileText size={20} className="text-blue-500" />;
    }
    return <File size={20} className="text-slate-400" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F5F2] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-black" />
          <span className="text-xs uppercase tracking-widest opacity-60">Initializing secure environment...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen font-sans text-[#1A1A1A] bg-[#F7F5F2] pt-24 pb-16 px-6 md:px-12">
      {/* Toast notifications */}
      {notify && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-lg max-w-sm transition-all duration-300 animate-in fade-in slide-in-from-bottom-5 ${
          notify.type === 'success' ? 'bg-[#E6F4EA] border-[#81C784] text-[#137333]' : 'bg-[#FCE8E6] border-[#F28B82] text-[#C5221F]'
        }`}>
          {notify.type === 'success' && <Check size={16} />}
          <span className="text-xs font-semibold leading-normal">{notify.message}</span>
        </div>
      )}

      {/* Outer Action Header */}
      <div className="max-w-7xl mx-auto flex items-center justify-between mb-12">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold opacity-60 hover:opacity-100 transition-all cursor-pointer"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </button>

        {user && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName} className="w-7 h-7 rounded-full border border-black/10 referrer-policy-no-referrer" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                  {user.displayName?.[0] || 'U'}
                </div>
              )}
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-semibold leading-none">{user.displayName}</span>
                <span className="text-[9px] opacity-40 leading-normal">{user.email}</span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-black/10 rounded-full text-[9px] uppercase tracking-wider font-bold bg-white hover:bg-neutral-50 transition-all cursor-pointer"
            >
              <LogOut size={10} />
              Logout
            </button>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Title Deck */}
        <div className="mb-12 border-b border-[#D1D1D1] pb-8">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-neutral-900 leading-none mb-3">
            Portfolio Deliverables Vault
          </h1>
          <p className="text-sm text-neutral-500 max-w-2xl leading-relaxed">
            A secure gateway connecting the Google Drive portfolio archive. Link your Google account with the interface below to view structural wireframes, export user research briefs, search design files, or safely test mock upload components.
          </p>
        </div>

        {authRequired ? (
          /* Sign-In Segment strictly respecting GSIs and requirements */
          <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-black/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.03)] p-12 md:p-16 text-center max-w-xl mx-auto my-12">
            <div className="w-12 h-12 bg-[#F3EFE9] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <UploadCloud size={24} className="text-neutral-500" />
            </div>
            <h3 className="text-lg font-normal mb-2">Connect Google Drive</h3>
            <p className="text-xs text-neutral-400 mb-8 leading-relaxed max-w-sm mx-auto">
              Please sign in with your Google account to grant permission to securely access and manage portfolio files and assets directly inside this client console.
            </p>

            <button 
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="gsi-material-button mx-auto shadow-md transition-shadow hover:shadow-lg disabled:opacity-50"
              style={{ display: 'inline-block' }}
            >
              <div className="gsi-material-button-state"></div>
              <div className="gsi-material-button-content-wrapper">
                <div className="gsi-material-button-icon">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    <path fill="none" d="M0 0h48v48H0z"></path>
                  </svg>
                </div>
                <span className="gsi-material-button-contents">
                  {isLoggingIn ? 'Verifying with Google...' : 'Sign in with Google'}
                </span>
              </div>
            </button>
          </div>
        ) : (
          /* Main Workspace Dashboard */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Side: Operations Drawer / Upload Component */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* File Uploader Container with standard Drag & Drop */}
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`bg-white transition-all rounded-2xl border p-8 text-center flex flex-col items-center justify-center cursor-pointer select-none group min-h-[220px] ${
                  dragOver ? 'border-[#4285F4] bg-[#4285F4]/5 scale-[1.01]' : 'border-dashed border-black/15 hover:border-black/30 bg-white/70'
                }`}
              >
                <input 
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  className="hidden" 
                />
                
                {isUploading ? (
                  <div className="space-y-3">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#4285F4]" />
                    <span className="text-xs font-semibold block text-[#4285F4]">{uploadProgress}</span>
                  </div>
                ) : (
                  <>
                    <div className="relative w-12 h-12 rounded-full bg-slate-50 border border-black/5 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <UploadCloud size={20} className="text-neutral-500" />
                    </div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">Upload to Drive</h4>
                    <p className="text-[11px] text-neutral-400 leading-normal max-w-[200px] mx-auto">
                      Drag files here or <span className="text-[#4285F4] font-medium group-hover:underline">browse</span> to upload mockups or briefs directly.
                    </p>
                  </>
                )}
              </div>

              {/* Action: Create Folder */}
              <div className="bg-white rounded-2xl border border-black/[0.08] p-6">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-1.5 opacity-80">
                  <Plus size={14} /> New Folder Workspace
                </h4>
                <form onSubmit={handleCreateFolder} className="space-y-3">
                  <input 
                    type="text"
                    required
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="E.g., Figma Exports"
                    className="w-full text-xs px-3 py-2.5 rounded-xl border border-black/10 focus:outline-none focus:border-black transition-all bg-neutral-50"
                  />
                  <button 
                    type="submit"
                    disabled={isCreatingFolder || !newFolderName.trim()}
                    className="w-full bg-neutral-900 text-white rounded-xl text-[10px] uppercase tracking-widest font-bold py-2.5 hover:bg-neutral-800 active:scale-98 transition-all flex items-center justify-center gap-1.5 disabled:opacity-40"
                  >
                    {isCreatingFolder ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      'Create Folder'
                    )}
                  </button>
                </form>
              </div>

              {/* Quick Specs card */}
              <div className="bg-[#EFECE8] rounded-2xl border border-black/5 p-6 space-y-3">
                <h4 className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 opacity-70">
                  <Info size={12} /> Secure Auth Specifications
                </h4>
                <p className="text-[11px] leading-relaxed text-neutral-600">
                  Authentication is powered directly by Google Auth through sandbox firebase tokens. Access credentials remain strictly local to your temporary session and are strictly forbidden from writing or syncing to backend databases without your request.
                </p>
              </div>
            </div>

            {/* Right Side: Explorer Grid / List Pane */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Filter and search panel */}
              <div className="bg-white rounded-2xl border border-black/[0.08] p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
                
                {/* Search Bar */}
                <form onSubmit={handleSearchSubmit} className="relative w-full md:max-w-sm">
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search folder/files..."
                    className="w-full text-xs px-9 py-2 rounded-xl bg-neutral-50 border border-black/5 focus:outline-none focus:border-black transition-all"
                  />
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <button type="submit" className="hidden" />
                </form>

                {/* Filters Row */}
                <div className="flex flex-wrap items-center gap-1 w-full md:w-auto">
                  {(['all', 'folder', 'document', 'image', 'video'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilterType(type)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer ${
                        filterType === type 
                          ? 'bg-neutral-900 text-white shadow-sm' 
                          : 'text-[#1A1A1A]/60 hover:bg-neutral-50 hover:text-black'
                      }`}
                    >
                      {type}s
                    </button>
                  ))}
                </div>

                {/* View togglers */}
                <div className="hidden sm:flex items-center gap-1 bg-neutral-50 p-1 border border-black/5 rounded-xl self-end md:self-auto">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg cursor-pointer transition-all ${viewMode === 'grid' ? 'bg-white text-black shadow-sm' : 'text-neutral-400'}`}
                  >
                    <Grid size={14} />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-lg cursor-pointer transition-all ${viewMode === 'list' ? 'bg-white text-black shadow-sm' : 'text-neutral-400'}`}
                  >
                    <List size={14} />
                  </button>
                </div>
              </div>

              {/* Files Rendering Container */}
              {isFetchingFiles ? (
                <div className="min-h-[400px] border border-black/[0.05] rounded-3xl bg-white/40 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-6 h-6 animate-spin text-neutral-400" />
                  <span className="text-xs uppercase tracking-widest opacity-40">Loading workspace data...</span>
                </div>
              ) : files.length === 0 ? (
                <div className="min-h-[400px] border border-dashed border-black/10 rounded-3xl bg-white/20 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-12 h-12 bg-white rounded-2xl border flex items-center justify-center mb-4 shadow-sm">
                    <Search size={18} className="text-neutral-300" />
                  </div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">No Files Discovered</h4>
                  <p className="text-[11px] text-neutral-400 max-w-[240px] leading-relaxed mb-4">
                    There are no matching files or folders found. Make sure you have mock items in Google Drive or upload a testing sheet.
                  </p>
                  <button 
                    onClick={() => { setSearchQuery(''); setFilterType('all'); }}
                    className="text-[10px] uppercase tracking-widest font-bold text-[#4285F4] hover:underline"
                  >
                    Clear Filter
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                /* Grid Layout Mode */
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {files.map((file) => (
                    <div 
                      key={file.id}
                      onClick={() => setSelectedFile(file)}
                      className={`bg-white hover:border-black/20 hover:shadow-md border rounded-2xl p-4 cursor-pointer transition-all flex flex-col justify-between group min-h-[140px] ${
                        selectedFile?.id === file.id ? 'border-neutral-900 ring-1 ring-black shadow-sm' : 'border-black/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.01)]'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="p-2 bg-neutral-50 rounded-xl">
                          {getFileIcon(file.mimeType)}
                        </div>
                        {file.size && (
                          <span className="text-[9px] font-mono text-neutral-400 bg-neutral-50 px-1.5 py-0.5 rounded">
                            {formatBytes(file.size)}
                          </span>
                        )}
                      </div>
                      
                      <div className="mt-4">
                        <h4 className="text-xs font-medium text-neutral-800 line-clamp-1 mb-1 break-all group-hover:text-black">
                          {file.name}
                        </h4>
                        <span className="text-[9px] text-neutral-400 block line-clamp-1">
                          {file.mimeType.split('.').pop()?.replace('vnd.google-apps.', '') || 'Unknown type'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* List Layout Mode */
                <div className="bg-white border border-black/[0.06] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
                  <div className="divide-y divide-[#EAEAEA]">
                    {files.map((file) => (
                      <div 
                        key={file.id}
                        onClick={() => setSelectedFile(file)}
                        className={`flex items-center justify-between p-4 cursor-pointer hover:bg-neutral-50 transition-all ${
                          selectedFile?.id === file.id ? 'bg-neutral-50/50 border-l-2 border-black' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-4">
                          <div className="p-2 bg-[#F6F5F2] rounded-xl self-center shrink-0">
                            {getFileIcon(file.mimeType)}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-medium text-neutral-800 line-clamp-1 break-all">
                              {file.name}
                            </h4>
                            <span className="text-[9px] text-neutral-400 block">
                              Mime: {file.mimeType.replace('application/vnd.google-apps.', '')}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-[10px] font-mono shrink-0">
                          <span className="text-neutral-400 text-[9px] hidden sm:inline">
                            {file.createdTime ? new Date(file.createdTime).toLocaleDateString() : '—'}
                          </span>
                          <span className="text-neutral-500 w-16 text-right">
                            {formatBytes(file.size)}
                          </span>
                          <ChevronRight size={14} className="text-neutral-300" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Drawer Panel: Selected File View and metadata actions */}
      {selectedFile && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-xs animate-in fade-in" onClick={() => setSelectedFile(null)}>
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-white shadow-2xl p-8 flex flex-col justify-between border-l border-black/10 animate-in slide-in-from-right-1/2 duration-300"
          >
            <div>
              {/* Drawer Top */}
              <div className="flex items-center justify-between border-b pb-5 mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Deliverable Inspector</h3>
                <button 
                  onClick={() => setSelectedFile(null)}
                  className="p-1 px-3 border rounded-full text-[9px] font-bold uppercase tracking-wider hover:bg-neutral-50 transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Icon / Thumbnail Box */}
              <div className="bg-[#FAF9F5] border rounded-2xl p-8 mb-6 flex flex-col items-center justify-center text-center">
                <div className="p-4 bg-white border border-black/5 rounded-2xl mb-4 shadow-xs">
                  {getFileIcon(selectedFile.mimeType)}
                </div>
                
                <h4 className="text-sm font-semibold tracking-tight text-neutral-800 break-all leading-snug px-4">
                  {selectedFile.name}
                </h4>
                <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider font-mono">
                  {formatBytes(selectedFile.size)}
                </p>
              </div>

              {/* File Specs Sheet */}
              <div className="space-y-4 border-b pb-6 mb-6">
                <h4 className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-2">Specifications</h4>
                
                <div className="grid grid-cols-3 gap-1.5 text-xs text-left">
                  <span className="text-neutral-400">File Mime</span>
                  <span className="col-span-2 text-neutral-800 break-all font-mono text-[10px]">{selectedFile.mimeType}</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-xs text-left">
                  <span className="text-neutral-400">Resource ID</span>
                  <span className="col-span-2 text-neutral-800 break-all font-mono text-[10px] select-all">{selectedFile.id}</span>
                </div>

                {selectedFile.createdTime && (
                  <div className="grid grid-cols-3 gap-1.5 text-xs text-left">
                    <span className="text-neutral-400">Linked On</span>
                    <span className="col-span-2 text-neutral-800">{new Date(selectedFile.createdTime).toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions Row strictly respecting user confirmation for deletions */}
            <div className="space-y-3">
              {selectedFile.webViewLink && (
                <a 
                  href={selectedFile.webViewLink} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="w-full bg-black text-white hover:bg-neutral-800 py-3 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <ExternalLink size={12} />
                  Open in Google Drive
                </a>
              )}

              <button 
                onClick={() => handleDeleteFile(selectedFile)}
                className="w-full bg-rose-50 text-rose-600 border border-rose-200/50 hover:bg-rose-100 py-3 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Trash2 size={12} />
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
