import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Plus, FolderOpen, Pin, PinOff, Trash2, Edit3,
  FileText, Tag, ChevronRight, Eye, Code
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useNotesStore } from '../store/notesStore';
import { noteFolders } from '../constants/mockData';
import { staggerContainer, staggerItem } from '../animations/variants';
import { cn, formatDate } from '../utils/helpers';

function NoteEditor({ note, onUpdate }) {
  const [isPreview, setIsPreview] = useState(false);
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note?.id]);

  useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => {
      if (title !== note.title || content !== note.content) {
        onUpdate(note.id, { title, content });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [title, content]);

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center text-text-muted">
        <div className="text-center">
          <FileText size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-sm">Select a note to start editing</p>
          <p className="text-xs mt-1">Or create a new one</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-muted">Last edited {formatDate(note.updatedAt)}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPreview(false)}
            className={cn(
              'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all cursor-pointer',
              !isPreview ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-text-primary'
            )}
          >
            <Edit3 size={12} /> Edit
          </button>
          <button
            onClick={() => setIsPreview(true)}
            className={cn(
              'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all cursor-pointer',
              isPreview ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-text-primary'
            )}
          >
            <Eye size={12} /> Preview
          </button>
        </div>
      </div>

      {/* Title */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="px-6 py-4 text-xl font-bold bg-transparent text-text-primary outline-none border-b border-border/50"
        placeholder="Note title..."
      />

      {/* Editor / Preview */}
      <div className="flex-1 overflow-y-auto">
        {isPreview ? (
          <div className="px-6 py-4 prose prose-invert prose-sm max-w-none
            [&_h1]:text-text-primary [&_h1]:text-xl [&_h1]:font-bold [&_h1]:mb-2
            [&_h2]:text-text-primary [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:mb-2
            [&_h3]:text-text-primary [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mb-1
            [&_p]:text-text-secondary [&_p]:mb-2
            [&_li]:text-text-secondary
            [&_code]:bg-bg-tertiary [&_code]:text-primary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:font-mono
            [&_pre]:bg-bg-primary [&_pre]:border [&_pre]:border-border [&_pre]:rounded-lg [&_pre]:p-4
            [&_pre_code]:bg-transparent [&_pre_code]:px-0 [&_pre_code]:py-0
            [&_strong]:text-text-primary
            [&_a]:text-primary [&_a]:no-underline [&_a:hover]:underline
          ">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        ) : (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-full px-6 py-4 bg-transparent text-sm text-text-secondary font-mono outline-none resize-none leading-relaxed"
            placeholder="Start writing in Markdown..."
          />
        )}
      </div>

      {/* Tags */}
      {note.tags && note.tags.length > 0 && (
        <div className="px-6 py-3 border-t border-border flex items-center gap-2">
          <Tag size={12} className="text-text-muted" />
          {note.tags.map((tag) => (
            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Notes() {
  const {
    activeNoteId, activeFolder, searchQuery,
    setActiveNote, setActiveFolder, setSearchQuery,
    addNote, updateNote, deleteNote, togglePin,
    getFilteredNotes, getActiveNote
  } = useNotesStore();

  const filteredNotes = getFilteredNotes();
  const activeNote = getActiveNote();

  const handleNewNote = () => {
    addNote({
      title: 'Untitled Note',
      content: '',
      folder: activeFolder === 'All Notes' ? 'React' : activeFolder,
      tags: [],
    });
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="flex flex-col h-[calc(100vh-8rem)]"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Notes & Snippets</h1>
          <p className="text-sm text-text-secondary mt-1">Your developer knowledge base</p>
        </div>
        <motion.button
          onClick={handleNewNote}
          className="flex items-center gap-2 px-4 py-2 rounded-lg gradient-primary text-white text-sm font-medium glow cursor-pointer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Plus size={16} /> New Note
        </motion.button>
      </motion.div>

      {/* Main Content */}
      <motion.div variants={staggerItem} className="flex-1 flex gap-0 glass rounded-xl overflow-hidden min-h-0">
        {/* Folders Sidebar */}
        <div className="w-48 border-r border-border flex-shrink-0 py-3">
          <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold px-4 mb-2">Folders</p>
          {noteFolders.map((folder) => (
            <button
              key={folder}
              onClick={() => setActiveFolder(folder)}
              className={cn(
                'w-full flex items-center gap-2 px-4 py-2 text-xs transition-all cursor-pointer',
                activeFolder === folder
                  ? 'text-primary bg-primary/5 border-r-2 border-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
              )}
            >
              <FolderOpen size={14} />
              {folder}
            </button>
          ))}
        </div>

        {/* Notes List */}
        <div className="w-72 border-r border-border flex flex-col flex-shrink-0">
          <div className="p-3 border-b border-border">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-bg-tertiary text-xs text-text-primary placeholder-text-muted outline-none border border-border focus:border-primary/30"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence>
              {filteredNotes.map((note) => (
                <motion.button
                  key={note.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActiveNote(note.id)}
                  className={cn(
                    'w-full text-left px-4 py-3 border-b border-border/50 transition-all group cursor-pointer',
                    activeNoteId === note.id
                      ? 'bg-primary/5 border-l-2 border-l-primary'
                      : 'hover:bg-surface-hover'
                  )}
                >
                  <div className="flex items-start justify-between">
                    <h4 className="text-sm font-medium text-text-primary truncate flex-1">
                      {note.isPinned && <Pin size={10} className="inline mr-1 text-primary" />}
                      {note.title}
                    </h4>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); togglePin(note.id); }}
                        className="text-text-muted hover:text-primary cursor-pointer"
                      >
                        {note.isPinned ? <PinOff size={12} /> : <Pin size={12} />}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                        className="text-text-muted hover:text-danger cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-text-muted mt-1 line-clamp-2">
                    {note.content.replace(/[#*`\[\]]/g, '').slice(0, 80)}...
                  </p>
                  <p className="text-[10px] text-text-muted mt-1.5">{formatDate(note.updatedAt)}</p>
                </motion.button>
              ))}
            </AnimatePresence>
            {filteredNotes.length === 0 && (
              <div className="flex items-center justify-center h-32 text-text-muted text-xs">
                No notes found
              </div>
            )}
          </div>
        </div>

        {/* Editor */}
        <NoteEditor note={activeNote} onUpdate={updateNote} />
      </motion.div>
    </motion.div>
  );
}
