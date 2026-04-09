import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { 
  FileCode, 
  Folder, 
  Trash2, 
  Edit3, 
  ChevronRight, 
  ChevronDown, 
  File, 
  FolderPlus, 
  FilePlus,
  Monitor,
  ExternalLink,
  Search,
  RotateCcw,
  Zap,
  Globe,
  Upload,
  Download,
  FileJson,
  FileType,
  FileImage,
  Braces
} from 'lucide-react';
import Editor from '@monaco-editor/react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import JSZip from 'jszip';

interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  parentId: string | null;
  isOpen?: boolean;
}

const INITIAL_FILES: FileNode[] = [
  { id: 'root', name: 'project', type: 'folder', parentId: null, isOpen: true },
  { id: 'index-html', name: 'index.html', type: 'file', parentId: 'root', content: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>My Awesome Site</title>\n  <style>\n    body {\n      font-family: "Inter", sans-serif;\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      min-height: 100vh;\n      margin: 0;\n      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n      color: white;\n      text-align: center;\n    }\n    .card {\n      background: rgba(255, 255, 255, 0.1);\n      backdrop-filter: blur(10px);\n      padding: 3rem;\n      border-radius: 2rem;\n      border: 1px solid rgba(255, 255, 255, 0.2);\n      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);\n    }\n    h1 {\n      font-size: 3.5rem;\n      margin: 0 0 1rem;\n      letter-spacing: -0.05em;\n    }\n    p {\n      font-size: 1.25rem;\n      opacity: 0.8;\n    }\n    button {\n      background: white;\n      color: #764ba2;\n      border: none;\n      padding: 1rem 2rem;\n      font-size: 1rem;\n      font-weight: bold;\n      border-radius: 1rem;\n      cursor: pointer;\n      transition: transform 0.2s;\n      margin-top: 2rem;\n    }\n    button:hover {\n      transform: scale(1.05);\n    }\n  </style>\n</head>\n<body>\n  <div class="card">\n    <h1>YUTOOLSS Editor</h1>\n    <p>Build something amazing in real-time.</p>\n    <button id="btn">Click for Magic</button>\n  </div>\n\n  <script>\n    const btn = document.getElementById("btn");\n    btn.onclick = () => {\n      alert("✨ Magic happens when you code! ✨");\n      document.body.style.background = "linear-gradient(135deg, #2af598 0%, #009efd 100%)";\n    };\n  </script>\n</body>\n</html>' },
];

const getFileIcon = (name: string, isActive: boolean) => {
  const ext = name.split('.').pop()?.toLowerCase();
  const colorClass = isActive ? "text-white" : "";
  
  switch (ext) {
    case 'html':
      return <FileCode size={16} className={cn(colorClass || "text-orange-500")} />;
    case 'css':
      return <FileType size={16} className={cn(colorClass || "text-blue-400")} />;
    case 'js':
    case 'ts':
    case 'jsx':
    case 'tsx':
      return <Braces size={16} className={cn(colorClass || "text-yellow-400")} />;
    case 'json':
      return <FileJson size={16} className={cn(colorClass || "text-emerald-400")} />;
    case 'svg':
    case 'png':
    case 'jpg':
    case 'jpeg':
      return <FileImage size={16} className={cn(colorClass || "text-purple-400")} />;
    default:
      return <File size={16} className={cn(colorClass || "text-zinc-400")} />;
  }
};

export default function WebEditor() {
  const [files, setFiles] = React.useState<FileNode[]>(INITIAL_FILES);
  const [activeFileId, setActiveFileId] = React.useState<string>('index-html');
  const [previewDoc, setPreviewDoc] = React.useState('');
  const [isRenaming, setIsRenaming] = React.useState<string | null>(null);
  const [renameValue, setRenameValue] = React.useState('');
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const activeFile = files.find(f => f.id === activeFileId);

  // Debounced preview update
  React.useEffect(() => {
    const timer = setTimeout(() => {
      const indexHtml = files.find(f => f.name === 'index.html' && f.type === 'file');
      if (indexHtml) {
        setPreviewDoc(indexHtml.content || '');
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [files]);

  const handleCreateFile = (parentId: string) => {
    const name = prompt('Enter file name (e.g. style.css):');
    if (!name) return;
    const newFile: FileNode = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      type: 'file',
      parentId,
      content: ''
    };
    setFiles(prev => {
      // Ensure parent folder is open
      return prev.map(f => f.id === parentId ? { ...f, isOpen: true } : f).concat(newFile);
    });
    setActiveFileId(newFile.id);
  };

  const handleCreateFolder = (parentId: string) => {
    const name = prompt('Enter folder name:');
    if (!name) return;
    const newFolder: FileNode = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      type: 'folder',
      parentId,
      isOpen: true
    };
    setFiles(prev => {
      // Ensure parent folder is open
      return prev.map(f => f.id === parentId ? { ...f, isOpen: true } : f).concat(newFolder);
    });
  };

  const handleDownloadZip = async () => {
    const zip = new JSZip();
    
    const addToZip = (parentId: string | null, currentPath: string) => {
      const children = files.filter(f => f.parentId === parentId);
      children.forEach(child => {
        const path = currentPath ? `${currentPath}/${child.name}` : child.name;
        if (child.type === 'folder') {
          addToZip(child.id, path);
        } else {
          zip.file(path, child.content || '');
        }
      });
    };

    addToZip('root', '');
    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project.zip';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDelete = (id: string) => {
    if (id === 'root') return;
    if (!confirm('Are you sure you want to delete this?')) return;
    
    const deleteRecursive = (targetId: string, currentFiles: FileNode[]): FileNode[] => {
      const children = currentFiles.filter(f => f.parentId === targetId);
      let updated = currentFiles.filter(f => f.id !== targetId);
      children.forEach(child => {
        updated = deleteRecursive(child.id, updated);
      });
      return updated;
    };

    setFiles(prev => deleteRecursive(id, prev));
    if (activeFileId === id) setActiveFileId('');
  };

  const handleRename = (id: string, currentName: string) => {
    setIsRenaming(id);
    setRenameValue(currentName);
  };

  const submitRename = () => {
    if (!isRenaming || !renameValue.trim()) return;
    setFiles(prev => prev.map(f => f.id === isRenaming ? { ...f, name: renameValue } : f));
    setIsRenaming(null);
  };

  const toggleFolder = (id: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, isOpen: !f.isOpen } : f));
  };

  const updateFileContent = (value: string | undefined) => {
    if (!activeFileId) return;
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content: value || '' } : f));
  };

  const handleZipImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const zip = new JSZip();
      const contents = await zip.loadAsync(file);
      const newFiles: FileNode[] = [];
      const folderMap = new Map<string, string>();
      
      // Create a root folder for the ZIP
      const zipRootId = Math.random().toString(36).substr(2, 9);
      newFiles.push({
        id: zipRootId,
        name: file.name.replace('.zip', ''),
        type: 'folder',
        parentId: 'root',
        isOpen: true
      });

      for (const [path, zipEntry] of Object.entries(contents.files)) {
        if (zipEntry.dir) {
          const folderId = Math.random().toString(36).substr(2, 9);
          const parts = path.split('/').filter(Boolean);
          const name = parts.pop() || '';
          const parentPath = parts.join('/');
          const parentId = parentPath ? folderMap.get(parentPath) : zipRootId;
          
          newFiles.push({
            id: folderId,
            name,
            type: 'folder',
            parentId: parentId || zipRootId,
            isOpen: true
          });
          folderMap.set(path.replace(/\/$/, ''), folderId);
        } else {
          const content = await zipEntry.async('string');
          const parts = path.split('/');
          const name = parts.pop() || '';
          const parentPath = parts.join('/');
          const parentId = parentPath ? folderMap.get(parentPath) : zipRootId;
          
          newFiles.push({
            id: Math.random().toString(36).substr(2, 9),
            name,
            type: 'file',
            parentId: parentId || zipRootId,
            content
          });
        }
      }

      setFiles(prev => [...prev, ...newFiles]);
      alert('ZIP file imported successfully!');
    } catch (error) {
      console.error('Error importing ZIP:', error);
      alert('Failed to import ZIP file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const openInNewTab = () => {
    const blob = new Blob([previewDoc], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  const testInGoogle = () => {
    openInNewTab();
  };

  const resetProject = () => {
    if (confirm('Reset project to initial state? All changes will be lost.')) {
      setFiles(INITIAL_FILES);
      setActiveFileId('index-html');
    }
  };

  const renderTree = (parentId: string | null) => {
    return files
      .filter(f => f.parentId === parentId)
      .map(node => (
        <div key={node.id} className="pl-4">
          <div 
            className={cn(
              "group flex items-center gap-2 py-1.5 px-3 rounded-xl cursor-pointer transition-all",
              activeFileId === node.id 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 ring-2 ring-blue-400 ring-offset-2 dark:ring-offset-zinc-950" 
                : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            )}
            onClick={() => node.type === 'folder' ? toggleFolder(node.id) : setActiveFileId(node.id)}
          >
            {node.type === 'folder' ? (
              node.isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
            ) : null}
            
            {node.type === 'folder' ? (
              <Folder size={16} className={cn(activeFileId === node.id ? "text-white" : "text-amber-500")} />
            ) : (
              getFileIcon(node.name, activeFileId === node.id)
            )}
            
            {isRenaming === node.id ? (
              <input 
                autoFocus
                value={renameValue}
                onChange={e => setRenameValue(e.target.value)}
                onBlur={submitRename}
                onKeyDown={e => e.key === 'Enter' && submitRename()}
                className="bg-white dark:bg-zinc-900 border border-blue-500 rounded-md px-2 py-0.5 text-xs outline-none text-zinc-900 dark:text-white"
              />
            ) : (
              <span className={cn(
                "text-xs font-bold truncate flex-1",
                activeFileId === node.id ? "text-white" : ""
              )}>{node.name}</span>
            )}

            <div className={cn(
              "hidden group-hover:flex items-center gap-1",
              activeFileId === node.id ? "text-white/80" : "text-zinc-400"
            )}>
              {node.type === 'folder' && (
                <button onClick={(e) => { e.stopPropagation(); handleCreateFile(node.id); }} title="New File" className="p-1 hover:text-white transition-colors"><FilePlus size={12} /></button>
              )}
              <button onClick={(e) => { e.stopPropagation(); handleRename(node.id, node.name); }} title="Rename" className="p-1 hover:text-white transition-colors"><Edit3 size={12} /></button>
              <button onClick={(e) => { e.stopPropagation(); handleDelete(node.id); }} title="Delete" className="p-1 hover:text-red-400 transition-colors"><Trash2 size={12} /></button>
            </div>
          </div>
          {node.type === 'folder' && node.isOpen && renderTree(node.id)}
        </div>
      ));
  };

  return (
    <ToolPageLayout
      title="Site Editor"
      description="A professional-grade web editor with live preview, file management, and instant browser testing."
      icon={Monitor}
      category="developer"
      howToUse={[
        "Manage your project files and folders in the explorer sidebar.",
        "Edit your code using the powerful Monaco editor with syntax highlighting.",
        "Watch your changes come to life instantly in the live preview window.",
        "Use 'Test in Browser' to view your site in a full-screen environment.",
        "Import existing projects via ZIP files to continue your work."
      ]}
    >
      <div className="h-[800px] flex flex-col border-2 border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] overflow-hidden bg-white dark:bg-zinc-950 shadow-2xl">
        {/* Toolbar */}
        <div className="h-14 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-6 bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="h-6 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-2" />
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={cn(
                "p-2 rounded-xl transition-all",
                isSidebarOpen ? "bg-blue-500/10 text-blue-600" : "hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-400"
              )}
            >
              <Monitor size={18} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={resetProject}
              className="flex items-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-widest text-zinc-500 hover:text-red-500 transition-colors"
            >
              <RotateCcw size={14} />
              Reset
            </button>
            <button 
              onClick={testInGoogle}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-95"
            >
              <Globe size={14} />
              Test in Browser
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <AnimatePresence initial={false}>
            {isSidebarOpen && (
              <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="border-r border-zinc-200 dark:border-zinc-800 flex flex-col bg-zinc-50/30 dark:bg-zinc-900/30 backdrop-blur-sm"
              >
                <div className="p-4 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Project Explorer</span>
                  <div className="flex gap-1">
                    <button onClick={() => handleCreateFile('root')} className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-blue-500" title="New File"><FilePlus size={16} /></button>
                    <button onClick={() => handleCreateFolder('root')} className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-amber-500" title="New Folder"><FolderPlus size={16} /></button>
                    <button onClick={() => fileInputRef.current?.click()} className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-emerald-500" title="Import ZIP"><Upload size={16} /></button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleZipImport} 
                      accept=".zip" 
                      className="hidden" 
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-1">
                  {renderTree(null)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Editor */}
          <div className="flex-1 flex flex-col min-w-0 bg-zinc-950">
            <div className="h-10 border-b border-zinc-200 dark:border-zinc-800 flex items-center px-4 bg-zinc-900/50">
              {activeFile ? (
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  {getFileIcon(activeFile.name, false)}
                  {activeFile.name}
                </div>
              ) : (
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 italic">Select a file to edit</span>
              )}
            </div>
            <div className="flex-1">
              <Editor
                height="100%"
                defaultLanguage="html"
                theme="vs-dark"
                value={activeFile?.content || ''}
                onChange={updateFileContent}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: 'on',
                  padding: { top: 20 },
                  smoothScrolling: true,
                  cursorBlinking: 'smooth',
                  fontFamily: 'JetBrains Mono, monospace',
                  bracketPairColorization: { enabled: true },
                  formatOnPaste: true,
                  formatOnType: true
                }}
              />
            </div>
          </div>

          {/* Preview */}
          <div className="w-[450px] border-l border-zinc-200 dark:border-zinc-800 flex flex-col bg-white">
            <div className="h-10 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-4 bg-zinc-50/50 dark:bg-zinc-900/50">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-blue-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Live Preview</span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(activeFile?.content || '')}`, '_blank')}
                  className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-blue-500 transition-all"
                  title="Search code on Google"
                >
                  <Search size={14} />
                </button>
                <button 
                  onClick={openInNewTab}
                  className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-blue-500 transition-all"
                  title="Open in New Tab"
                >
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>
            <div className="flex-1 relative group">
              <iframe 
                srcDoc={previewDoc}
                title="preview"
                className="w-full h-full border-none"
                sandbox="allow-scripts"
              />
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="px-3 py-1.5 bg-zinc-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/10">
                  Interactive Preview
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
