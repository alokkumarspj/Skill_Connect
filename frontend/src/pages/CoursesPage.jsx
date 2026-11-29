import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { courseApi } from '../api/courseApi';
import { enrollmentApi } from '../api/enrollmentApi';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import CourseCard from '../components/courses/CourseCard';
import CourseDetailModal from '../components/courses/CourseDetailModal';
import CourseFormModal from '../components/admin/CourseFormModal';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Search, Filter, BookX, Compass } from 'lucide-react';

/**
 * Student Course Catalog & Discovery View
 * 
 * Supports keyword search, category pills, course detail modals,
 * and seamless one-click enrollment.
 * 
 */
const CoursesPage = () => {
  const { user, isAdmin } = useAuth();
  const { notifySuccess, notifyError, notifyInfo } = useNotification();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState(new Set());
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [editingCourse, setEditingCourse] = useState(null);

  // Fetch courses and categories
  const loadCourses = async () => {
    setLoading(true);
    try {
      const data = await courseApi.getAllCourses(searchQuery, selectedCategory);
      setCourses(data);
    } catch (err) {
      notifyError('Failed to load course catalog. Please check backend services.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch enrolled courses for the logged-in student
  const loadUserEnrollments = async () => {
    if (user?.id) {
      try {
        const enrollments = await enrollmentApi.getStudentEnrollments(user.id);
        const ids = new Set(enrollments.map((e) => e.courseId));
        setEnrolledCourseIds(ids);
      } catch (err) {
        console.warn('Could not load user enrollments:', err);
      }
    } else {
      setEnrolledCourseIds(new Set());
    }
  };

  useEffect(() => {
    courseApi.getCategories().then((cats) => {
      setCategories(['All', ...cats]);
    }).catch(() => {
      setCategories(['All', 'Web Development', 'Frontend Development', 'Cloud Computing', 'Data Science', 'DevOps']);
    });
  }, []);

  useEffect(() => {
    loadCourses();
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    loadUserEnrollments();
  }, [user]);

  // Handle enrollment
  const handleEnroll = async (course) => {
    if (!user) {
      notifyInfo('Please sign in or register to enroll in courses.');
      navigate('/login');
      return;
    }

    try {
      const result = await enrollmentApi.enroll(user.id, course.id);
      if (result.success) {
        notifySuccess(`Successfully enrolled in "${course.title}"!`);
        setEnrolledCourseIds((prev) => new Set([...prev, course.id]));
      } else {
        notifyError(result.message || 'Enrollment failed.');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not complete enrollment.';
      notifyError(msg);
    }
  };

  return (
    <div className="space-y-8 py-6">
      {/* Hero Header */}
      <div className="card-chai rounded-3xl border border-border p-6 sm:p-10 shadow-sm bg-card/85 backdrop-blur-md transition-colors">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold mb-3 border border-border">
            <Compass className="w-3.5 h-3.5 text-brand" />
            <span>Curated Upskilling Tracks</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-3 font-montserrat">
            Explore Training Courses
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Discover industry-aligned courses in modern full-stack development, cloud native systems, and DevOps. Self-enroll instantly and track your curriculum.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mt-8 relative max-w-xl">
          <Search className="w-5 h-5 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by course title or keyword (e.g. Spring, React, AWS)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring bg-background transition"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full border text-xs font-bold transition-all duration-200 whitespace-nowrap cursor-pointer hover:-translate-y-0.5 ${
                  isSelected ? 'shadow-md shadow-orange-500/20' : 'hover:border-orange-500/50'
                }`}
                style={{
                  backgroundColor: isSelected ? '#f97316' : 'var(--card)',
                  borderColor: isSelected ? '#f97316' : 'var(--border)',
                  color: isSelected ? '#ffffff' : 'var(--foreground)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Courses Grid or Skeleton Loading */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="card-chai p-3 space-y-3">
              <Skeleton className="aspect-video w-full rounded-xl" />
              <div className="p-2 space-y-2.5">
                <Skeleton className="h-5 w-3/4 rounded-md" />
                <Skeleton className="h-3 w-full rounded" />
                <Skeleton className="h-3 w-5/6 rounded" />
                <div className="flex gap-2 pt-2">
                  <Skeleton className="h-5 w-16 rounded-md" />
                  <Skeleton className="h-5 w-14 rounded-md" />
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-border/40">
                  <Skeleton className="h-6 w-20 rounded" />
                  <Skeleton className="h-8 w-24 rounded-md" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="card-chai rounded-3xl py-12 px-6 text-center max-w-md mx-auto">
          <img
            src="/illustrations/Online%20learning-bro.svg"
            alt="No matching courses found"
            className="w-48 h-48 mx-auto mb-3 object-contain select-none"
          />
          <h3 className="font-bold text-foreground text-lg mb-1 font-montserrat" style={{ color: 'var(--foreground)' }}>
            No courses found
          </h3>
          <p className="text-xs text-muted-foreground mb-6">
            Try adjusting your search criteria or select another category filter.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isAdmin={isAdmin}
              isEnrolled={enrolledCourseIds.has(course.id)}
              onEnroll={handleEnroll}
              onEdit={(c) => setEditingCourse(c)}
              onViewDetails={(c) => setSelectedCourse(c)}
            />
          ))}
        </div>
      )}

      {/* Course Detail Modal */}
      <CourseDetailModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
        isAdmin={isAdmin}
        isEnrolled={selectedCourse ? enrolledCourseIds.has(selectedCourse.id) : false}
        onEnroll={handleEnroll}
        onEdit={(c) => setEditingCourse(c)}
      />

      {/* Admin Edit Course Modal */}
      {isAdmin && (
        <CourseFormModal
          isOpen={!!editingCourse}
          onClose={() => setEditingCourse(null)}
          initialData={editingCourse}
          onSubmit={async (courseData) => {
            try {
              await courseApi.updateCourse(editingCourse.id, courseData);
              notifySuccess(`Course "${courseData.title}" updated successfully!`);
              setEditingCourse(null);
              loadCourses();
              loadCategories();
            } catch (err) {
              notifyError(err.response?.data?.message || 'Failed to update course.');
            }
          }}
        />
      )}
    </div>
  );
};

export default CoursesPage;
