import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Course Add & Update Modal
 * 
 * Portaled to document.body with z-[100] coverage over navbar and footer.
 * Accessible form modal for administrators to manage course offerings.
 * 
 */
const CourseFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Web Development',
    trainer: '',
    duration: '',
    fee: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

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

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        category: initialData.category || 'Web Development',
        trainer: initialData.trainer || '',
        duration: initialData.duration || '',
        fee: initialData.fee || '',
        description: initialData.description || ''
      });
    } else {
      setFormData({
        title: '',
        category: 'Web Development',
        trainer: '',
        duration: '',
        fee: '',
        description: ''
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Title is required';
    if (!formData.trainer.trim()) errs.trainer = 'Trainer name is required';
    if (!formData.duration.trim()) errs.duration = 'Duration is required';
    if (!formData.fee || isNaN(formData.fee) || Number(formData.fee) < 0) {
      errs.fee = 'Please enter a valid tuition fee (>= 0)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...formData,
      fee: Number(formData.fee)
    });
  };

  return createPortal(
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="rounded-3xl max-w-xl w-full p-6 sm:p-8 relative border shadow-2xl transition-colors duration-200"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--border)',
          color: 'var(--foreground)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-foreground mb-1 font-montserrat">
          {initialData ? 'Update Course Offering' : 'Add New Training Course'}
        </h2>
        <p className="text-xs text-muted-foreground mb-6">
          Fill in the details below to publish to the student catalog.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-foreground uppercase mb-1 tracking-wider">
              Course Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Full Stack Microservices with Spring Boot"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition ${
                errors.title ? 'border-destructive bg-destructive/10' : 'border-input'
              }`}
            />
            {errors.title && <p className="text-xs text-destructive mt-1">{errors.title}</p>}
          </div>

          {/* Category & Trainer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-foreground uppercase mb-1 tracking-wider">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-input text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition"
              >
                <option value="Web Development">Web Development</option>
                <option value="Frontend Development">Frontend Development</option>
                <option value="Cloud Computing">Cloud Computing</option>
                <option value="Data Science">Data Science</option>
                <option value="DevOps">DevOps</option>
                <option value="Cybersecurity">Cybersecurity</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground uppercase mb-1 tracking-wider">
                Trainer / Instructor *
              </label>
              <input
                type="text"
                value={formData.trainer}
                onChange={(e) => setFormData({ ...formData, trainer: e.target.value })}
                placeholder="e.g. Rajesh Kulkarni"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition ${
                  errors.trainer ? 'border-destructive bg-destructive/10' : 'border-input'
                }`}
              />
              {errors.trainer && <p className="text-xs text-destructive mt-1">{errors.trainer}</p>}
            </div>
          </div>

          {/* Duration & Fee */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-foreground uppercase mb-1 tracking-wider">
                Duration *
              </label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="e.g. 8 Weeks (Self-paced)"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition ${
                  errors.duration ? 'border-destructive bg-destructive/10' : 'border-input'
                }`}
              />
              {errors.duration && <p className="text-xs text-destructive mt-1">{errors.duration}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground uppercase mb-1 tracking-wider">
                Tuition Fee (₹ INR) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.fee}
                onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                placeholder="e.g. 4999.00"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition ${
                  errors.fee ? 'border-destructive bg-destructive/10' : 'border-input'
                }`}
              />
              {errors.fee && <p className="text-xs text-destructive mt-1">{errors.fee}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-foreground uppercase mb-1 tracking-wider">
              Curriculum Description
            </label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide a comprehensive summary of modules and projects covered..."
              className="w-full px-4 py-2.5 rounded-xl border border-input text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-ring transition resize-none"
            />
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="solid"
              size="sm"
            >
              {initialData ? 'Save Changes' : 'Publish Course'}
            </Button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default CourseFormModal;
