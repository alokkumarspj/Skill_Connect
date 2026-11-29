import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { 
  X, 
  Clock, 
  User, 
  CheckCircle2, 
  BookOpen, 
  Award, 
  ShieldCheck, 
  Layers,
  ArrowRight,
  Pencil
} from 'lucide-react';

/**
 * Detailed Course View Modal
 * 
 * Portaled to document.body with full-screen z-[100] coverage over navbar and footer.
 * Features 100% opaque solid background, background scroll locking, and specs bar.
 * 
 */
const CourseDetailModal = ({ course, isOpen, onClose, isEnrolled, isAdmin, onEnroll, onEdit }) => {
  // Lock background scrolling and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !course) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border p-6 sm:p-8 relative transition-colors duration-200"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--border)',
          color: 'var(--foreground)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-orange-500/10 hover:text-orange-500 transition cursor-pointer"
          style={{ color: 'var(--muted-foreground)' }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category Pill */}
        <div className="mb-3">
          <Chip tone="blue">{course.category}</Chip>
        </div>

        {/* Title */}
        <h2
          className="text-2xl sm:text-3xl font-extrabold leading-tight mb-4 font-montserrat"
          style={{ color: 'var(--foreground)' }}
        >
          {course.title}
        </h2>

        {/* Highlight Specs Bar */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl border text-xs mb-6"
          style={{
            backgroundColor: 'var(--secondary)',
            borderColor: 'var(--border)',
            color: 'var(--muted-foreground)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold" style={{ color: 'var(--muted-foreground)' }}>Trainer</span>
              <strong style={{ color: 'var(--foreground)' }}>{course.trainer}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold" style={{ color: 'var(--muted-foreground)' }}>Duration</span>
              <strong style={{ color: 'var(--foreground)' }}>{course.duration}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold" style={{ color: 'var(--muted-foreground)' }}>Certificate</span>
              <strong style={{ color: 'var(--foreground)' }}>Wipro Certified</strong>
            </div>
          </div>
        </div>

        {/* Detailed Curriculum */}
        <div className="space-y-4 mb-8">
          <h3
            className="font-bold text-sm uppercase tracking-wider flex items-center gap-2"
            style={{ color: 'var(--foreground)' }}
          >
            <BookOpen className="w-4 h-4 text-brand" />
            Curriculum & Overview
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
            {course.description || 'This course offers in-depth instruction with real-world enterprise architectures, test-driven microservice workflows, and containerized deployments.'}
          </p>

          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--foreground)' }}>
              What You Will Learn
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Enterprise design patterns</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Microservice decomposition</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Stateless security with JWT</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Hands-on Capstone delivery</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
          <div>
            <span className="text-[10px] uppercase font-bold block tracking-wider" style={{ color: 'var(--muted-foreground)' }}>
              Tuition Fee
            </span>
            <span className="text-2xl font-black font-montserrat" style={{ color: 'var(--foreground)' }}>
              ₹{Number(course.fee).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Close
            </Button>

            {isAdmin ? (
              <Button
                variant="solid"
                iconRight={null}
                onClick={() => {
                  onClose();
                  if (onEdit) onEdit(course);
                }}
              >
                <Pencil className="w-4 h-4" />
                Edit Course
              </Button>
            ) : isEnrolled ? (
              <Button
                variant="muted"
                disabled
                className="cursor-default"
              >
                Already Enrolled
              </Button>
            ) : (
              <Button
                variant="solid"
                onClick={() => {
                  onEnroll(course);
                  onClose();
                }}
              >
                Enroll Now
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CourseDetailModal;
