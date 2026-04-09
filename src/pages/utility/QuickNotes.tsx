import React from 'react';
import ToolPageLayout from '@/src/components/ToolPageLayout';
import { FileText, Plus, Trash2, Save, Search, Clock, Check } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  date: number;
}

export default function QuickNotes() {
  const [notes, setNotes] = React.useState<Note[]>(() => {
    const saved = localStorage.getItem('yutoolss-notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeNote, setActiveNote] = React.useState<Note | null>(null);
  const [search, setSearch] = React.useState('');

  React.useEffect(() => {
    localStorage.setItem('yutoolss-notes', JSON.stringify(notes));
  }, [notes]);

  const createNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      date: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(notes.map(n => n.id === id ? { ...n, ...updates, date: Date.now() } : n));
    if (activeNote?.id === id) {
      setActiveNote({ ...activeNote, ...updates, date: Date.now() });
    }
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
    if (activeNote?.id === id) setActiveNote(null);
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ToolPageLayout
      title="Quick Notes"
      description="A simple, browser-based notepad to quickly jot down ideas and snippets."
      icon={FileText}
      category="utility"
      howToUse={[
        "Click 'New Note' to start writing.",
        "Your notes are automatically saved to your browser's local storage.",
        "Search through your notes using the search bar.",
        "Delete notes you no longer need."
      ]}
    >
      <div className="grid lg:grid-cols-3 gap-8 h-[600px]">
        {/* Sidebar */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <button
            onClick={createNote}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            New Note
          </button>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl text-sm focus:border-blue-500 focus:ring-0"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-2 no-scrollbar">
            {filteredNotes.map((note) => (
              <button
                key={note.id}
                onClick={() => setActiveNote(note)}
                className={`w-full p-4 rounded-2xl text-left transition-all border-2 ${
                  activeNote?.id === note.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500/50'
                    : 'bg-white dark:bg-zinc-900 border-transparent hover:border-zinc-200 dark:hover:border-zinc-800'
                }`}
              >
                <div className="font-bold text-zinc-900 dark:text-white truncate mb-1">{note.title}</div>
                <div className="text-xs text-zinc-500 line-clamp-1">{note.content || 'No content...'}</div>
                <div className="text-[10px] text-zinc-400 mt-2 flex items-center gap-1">
                  <Clock size={10} />
                  {new Date(note.date).toLocaleDateString()}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] flex flex-col overflow-hidden shadow-sm">
          {activeNote ? (
            <>
              <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                  className="flex-1 bg-transparent border-none focus:ring-0 font-black text-xl text-zinc-900 dark:text-white px-0"
                  placeholder="Note Title"
                />
                <button
                  onClick={() => deleteNote(activeNote.id)}
                  className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              <textarea
                value={activeNote.content}
                onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
                className="flex-1 p-8 bg-transparent border-none focus:ring-0 text-zinc-700 dark:text-zinc-300 resize-none font-medium leading-relaxed"
                placeholder="Start typing your note here..."
              />
              <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                <span>{activeNote.content.length} characters</span>
                <span className="flex items-center gap-1">
                  <Check size={12} /> Auto-saved
                </span>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-400 p-12 text-center">
              <FileText size={64} className="mb-4 opacity-20" />
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">No Note Selected</h3>
              <p className="text-sm max-w-xs">Select a note from the sidebar or create a new one to start writing.</p>
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
}
