import React, { useState, useEffect } from 'react';
import { courseApi } from '../api/courseApi';
import { useNotification } from '../context/NotificationContext';
import CourseFormModal from '../components/admin/CourseFormModal';
import DeleteConfirmModal from '../components/admin/DeleteConfirmModal';
import CourseCard from '../components/courses/CourseCard';
import CourseDetailModal from '../components/courses/CourseDetailModal';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { 
  ShieldCheck, 
  Plus, 
  Pencil, 
  Trash2, 
  Search, 
  Loader2, 
  BookOpen,
  LayoutList,
  LayoutGrid
} from 'lucide-react';

/**
 * Administrator Course Management Suite
 * 
 * Provides Add, Update, Delete, and listing capabilities for courses.
 * 
 */
const getCategoryTone = (cat = '') => {
  const lower = cat.toLowerCase();
  if (lower.includes('cloud') || lower.includes('devops')) return 'blue';
  if (lower.includes('web') || lower.includes('front')) return 'amber';
  if (lower.includes('data') || lower.includes('ai')) return 'special';
  return 'success';
};

const AdminDashboardPage = () => {
  const { notifySuccess, notifyError } = useNotification();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [viewMode, setViewMode] = useState('table');
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const data = await courseApi.getAllCourses(search, '');
      setCourses(data);
    } catch (err) {
      notifyError('Failed to load courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [search]);

  // Handle Create or Update submission
  const handleFormSubmit = async (formData) => {
    try {
      if (editingCourse) {
        await courseApi.updateCourse(editingCourse.id, formData);
        notifySuccess(`Updated "${formData.title}" successfully.`);
      } else {
        await courseApi.createCourse(formData);
        notifySuccess(`Created new course "${formData.title}".`);
      }
      setIsFormOpen(false);
      setEditingCourse(null);
      fetchCourses();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save course changes.';
      notifyError(msg);
    }
  };

  // Handle Delete confirmation
  const handleDeleteConfirm = async () => {
    if (!courseToDelete) return;
    try {
      await courseApi.deleteCourse(courseToDelete.id);
      notifySuccess(`Deleted course "${courseToDelete.title}".`);
      setIsDeleteOpen(false);
      setCourseToDelete(null);
      fetchCourses();
    } catch (err) {
      notifyError('Failed to delete course.');
    }
  };

  return (
    <div className="space-y-8 py-6">
      {/* Top Banner */}
      <div className="card-chai rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-bold mb-2 border border-border">
              <ShieldCheck className="w-3.5 h-3.5 text-brand" />
              <span>Administrator Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight font-montserrat">
              Course Management Console
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Add new training programs, edit existing curricula, or retire inactive courses.
            </p>
          </div>

          <Button
            variant="solid"
            size="md"
            iconRight={null}
            onClick={() => {
              setEditingCourse(null);
              setIsFormOpen(true);
            }}
            className="shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add New Course
          </Button>
        </div>

        {/* Search bar & count inside admin console */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search catalog by title..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring bg-background transition"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {!loading && (
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-secondary border border-border w-fit" style={{ color: 'var(--muted-foreground)' }}>
                Showing <strong style={{ color: 'var(--foreground)' }}>{courses.length}</strong> {courses.length === 1 ? 'course' : 'courses'}
              </span>
            )}
            {/* Table / Cards View Switcher */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-secondary/80 border border-border">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'table' ? 'bg-background shadow-xs border border-border/70' : 'opacity-65 hover:opacity-100'
                }`}
                style={{ color: 'var(--foreground)' }}
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'cards' ? 'bg-background shadow-xs border border-border/70' : 'opacity-65 hover:opacity-100'
                }`}
                style={{ color: 'var(--foreground)' }}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Management View (Table or Cards) */}
      <div className={viewMode === 'table' ? 'card-chai rounded-3xl overflow-hidden shadow-xs' : ''}>
        {loading ? (
          <div className="card-chai rounded-3xl py-20 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin text-brand" />
            <p className="text-sm font-medium">Loading course catalog...</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="card-chai rounded-3xl py-16 text-center text-muted-foreground">
            <BookOpen className="w-10 h-10 mx-auto mb-2 text-muted-foreground/60" />
            <p className="text-sm">No courses found matching the search criteria.</p>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                isAdmin={true}
                onEdit={(c) => {
                  setEditingCourse(c);
                  setIsFormOpen(true);
                }}
                onViewDetails={(c) => setSelectedCourse(c)}
              />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/70 border-b border-border text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--muted-foreground)' }}>
                <tr>
                  <th className="pl-6 pr-3 py-4 w-10">#</th>
                  <th className="px-4 py-4">Course Title &amp; Category</th>
                  <th className="px-4 py-4">Trainer</th>
                  <th className="px-4 py-4">Duration</th>
                  <th className="px-4 py-4">Tuition Fee</th>
                  <th className="pl-4 pr-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {courses.map((course, idx) => (
                  <tr
                    key={course.id}
                    className="group hover:bg-orange-500/[0.04] transition-colors duration-150"
                  >
                    <td className="pl-6 pr-3 py-4 font-mono text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-bold line-clamp-1 mb-1.5 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors" style={{ color: 'var(--foreground)' }}>
                        {course.title}
                      </div>
                      <Chip tone={getCategoryTone(course.category)}>{course.category}</Chip>
                    </td>
                    <td className="px-4 py-4 font-medium text-xs sm:text-sm" style={{ color: 'var(--foreground)' }}>
                      {course.trainer}
                    </td>
                    <td className="px-4 py-4">
                      <Chip tone="amber">{course.duration}</Chip>
                    </td>
                    <td className="px-4 py-4 font-bold font-mono text-sm" style={{ color: 'var(--foreground)' }}>
                      ₹{Number(course.fee).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="pl-4 pr-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setEditingCourse(course);
                            setIsFormOpen(true);
                          }}
                          className="p-2 rounded-xl border border-border/80 bg-background/80 hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-600 dark:hover:text-orange-400 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
                          style={{ color: 'var(--foreground)' }}
                          title="Edit course"
                          aria-label={`Edit ${course.title}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setCourseToDelete(course);
                            setIsDeleteOpen(true);
                          }}
                          className="p-2 rounded-xl border border-border/80 bg-background/80 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
                          style={{ color: 'var(--muted-foreground)' }}
                          title="Delete course"
                          aria-label={`Delete ${course.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Course Detail Preview Modal (from Card View) */}
      <CourseDetailModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
        isAdmin={true}
        onEdit={(c) => {
          setEditingCourse(c);
          setIsFormOpen(true);
        }}
      />

      {/* Add / Edit Modal */}
      <CourseFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCourse(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingCourse}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setCourseToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        courseTitle={courseToDelete?.title || ''}
      />
    </div>
  );
};

export default AdminDashboardPage;
