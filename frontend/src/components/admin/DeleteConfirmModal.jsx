import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Delete Confirmation Modal
 * 
 * Portaled to document.body with z-[100] coverage over navbar and footer.
 * Safety confirmation before removing a course from the catalog.
 * Follows enterprise destructive action guidelines:
 * - Specific copy explaining the effect
 * - Safe choice (Cancel) focused first
 * - Danger red button only on the final confirm action
 * 
 */
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, courseTitle }) => {
  // Lock background scroll and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="rounded-3xl max-w-md w-full p-6 relative border shadow-2xl transition-colors duration-200"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--border)',
          color: 'var(--foreground)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center text-destructive mb-4">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2 font-montserrat">
          Delete Course?
        </h3>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Are you sure you want to remove <strong className="text-foreground">"{courseTitle}"</strong> from the catalog? This will permanently delete the course and all associated student enrollments.
        </p>

        <div className="flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            autoFocus
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={onConfirm}
          >
            Confirm Delete
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DeleteConfirmModal;
