import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Keyboard, X } from 'lucide-react';
import { cn } from '../lib/utils';

const shortcuts = [
  { keys: 'Ctrl+K', description: 'Quick search' },
  { keys: 'Ctrl+N', description: 'New task' },
  { keys: 'Ctrl+E', description: 'Edit task' },
  { keys: 'Delete', description: 'Delete task' },
  { keys: '?', description: 'Show shortcuts' },
];

export function KeyboardShortcutsModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = document.createElement('div');
    document.body.appendChild(el);
    portalRef.current = el;
    return () => {
      document.body.removeChild(el);
    };
  }, []);

  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !portalRef.current) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
        className={cn('relative z-10 w-full max-w-md rounded-2xl p-6', 'glass-panel')}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2
            id="shortcuts-title"
            className="text-lg font-display font-semibold text-white"
          >
            Keyboard Shortcuts
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3">
          {shortcuts.map((shortcut) => (
            <div
              key={shortcut.keys}
              className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-white/5"
            >
              <div className="flex items-center gap-3">
                <Keyboard className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-300">{shortcut.description}</span>
              </div>
              <kbd className="px-2.5 py-1 text-xs font-mono text-slate-200 bg-white/10 border border-white/10 rounded-md">
                {shortcut.keys}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>,
    portalRef.current,
  );
}