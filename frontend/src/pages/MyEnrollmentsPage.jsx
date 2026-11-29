import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { enrollmentApi } from '../api/enrollmentApi';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import {
  BookmarkCheck,
  Calendar,
  Clock,
  User,
  Trash2,
  Loader2,
  CheckCircle2,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

/**
 * Student "My Enrollments" Portal
 *
 * Displays enrolled courses, summary stats, status filters,
 * subscription dates, and cancellation actions.
 *
 */
const CATEGORY_TONES = ['blue', 'amber', 'special'];
const getCategoryTone = (cat = '') => {
  const lower = cat.toLowerCase();
  if (lower.includes('cloud') || lower.includes('devops')) return 'blue';
  if (lower.includes('web') || lower.includes('front')) return 'amber';
  if (lower.includes('data') || lower.includes('ai')) return 'special';
  return CATEGORY_TONES[cat.length % CATEGORY_TONES.length];
};

const MyEnrollmentsPage = () => {
  const { user } = useAuth();
  const { notifySuccess, notifyError } = useNotification();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');

  const fetchEnrollments = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const data = await enrollmentApi.getStudentEnrollments(user.id);
      setEnrollments(data || []);
    } catch (err) {
      notifyError('Failed to load your enrolled courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, [user]);

  const handleCancelEnrollment = async (enrollmentId, courseTitle) => {
    if (!window.confirm(`Are you sure you want to cancel your enrollment in "${courseTitle}"?`)) {
      return;
    }

    try {
      await enrollmentApi.cancelEnrollment(enrollmentId);
      notifySuccess(`Enrollment cancelled for "${courseTitle}".`);
      fetchEnrollments();
    } catch (err) {
      notifyError('Could not cancel enrollment.');
    }
  };

  const stats = useMemo(() => {
    const active = enrollments.filter((e) => e.status !== 'CANCELLED' && e.status !== 'COMPLETED').length;
    const cancelled = enrollments.filter((e) => e.status === 'CANCELLED').length;
    return { total: enrollments.length, active, cancelled };
  }, [enrollments]);

  const filteredEnrollments = useMemo(() => {
    if (statusFilter === 'ACTIVE') {
      return enrollments.filter((e) => e.status !== 'CANCELLED');
    }
    if (statusFilter === 'CANCELLED') {
      return enrollments.filter((e) => e.status === 'CANCELLED');
    }
    return enrollments;
  }, [enrollments, statusFilter]);

  const getStatusChip = (status) => {
    switch (status) {
      case 'COMPLETED':
        return (
          <Chip tone="amber" className="gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </Chip>
        );
      case 'CANCELLED':
        return <Chip tone="danger">Cancelled</Chip>;
      default:
        return (
          <Chip tone="success" className="gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active Enrollment
          </Chip>
        );
    }
  };

  const getAccentBar = (status) => {
    if (status === 'CANCELLED') return 'bg-neutral-400/60';
    if (status === 'COMPLETED') return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-6 py-8 max-w-6xl mx-auto">
      {/* Header & Summary Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-chai rounded-3xl p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs font-semibold mb-3 border border-border" style={{ color: 'var(--foreground)' }}>
              <BookmarkCheck className="w-3.5 h-3.5 text-brand" />
              <span>Student Learning Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-montserrat" style={{ color: 'var(--foreground)' }}>
              My Enrollments
            </h1>
            <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
              Welcome back, <strong style={{ color: 'var(--foreground)' }}>{user?.name}</strong>. Track your active cohorts and learning progress.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-3 py-1.5 rounded-xl bg-secondary/80 border border-border text-center min-w-[58px]">
              <span className="text-base font-black block leading-tight font-montserrat" style={{ color: 'var(--foreground)' }}>
                {stats.total}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider block mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                Total
              </span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-center min-w-[58px]">
              <span className="text-base font-black text-emerald-600 dark:text-emerald-400 block leading-tight font-montserrat">
                {stats.active}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block mt-0.5">
                Active
              </span>
            </div>
            <Button variant="solid" size="sm" asChild className="ml-1">
              <Link to="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Filter Tabs */}
      {!loading && enrollments.length > 0 && (
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-secondary/70 border border-border">
            {[
              { key: 'ALL', label: `All (${stats.total})` },
              { key: 'ACTIVE', label: `Active (${stats.active})` },
              { key: 'CANCELLED', label: `Cancelled (${stats.cancelled})` },
            ].map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active ? 'bg-background shadow-xs border border-border/70' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ color: 'var(--foreground)' }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Enrollments List */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin text-brand" />
          <p className="text-sm font-medium">Loading your enrollments...</p>
        </div>
      ) : enrollments.length === 0 ? (
        <div className="card-chai rounded-3xl py-12 px-6 text-center max-w-md mx-auto">
          <img
            src="/illustrations/Online%20learning-bro.svg"
            alt="No active enrollments yet"
            className="w-52 h-52 mx-auto mb-3 object-contain select-none"
          />
          <h3 className="font-bold text-lg mb-1 font-montserrat" style={{ color: 'var(--foreground)' }}>
            No active enrollments yet
          </h3>
          <p className="text-xs mb-6 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
            You haven't subscribed to any courses yet. Browse our catalog and start upskilling today!
          </p>
          <Button variant="solid" size="sm" asChild>
            <Link to="/courses">Explore Catalog</Link>
          </Button>
        </div>
      ) : filteredEnrollments.length === 0 ? (
        <div className="card-chai rounded-2xl py-12 px-6 text-center">
          <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>
            No enrollments match the selected filter.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEnrollments.map((item, idx) => {
            const isCancelled = item.status === 'CANCELLED';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -2 }}
                className={`group relative card-chai rounded-2xl overflow-hidden p-5 sm:p-6 transition-shadow duration-200 hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isCancelled ? 'opacity-75' : ''
                }`}
              >
                {/* Left Status Accent Bar */}
                <div className={`absolute inset-y-0 left-0 w-1 ${getAccentBar(item.status)}`} />

                <div className="space-y-2.5 max-w-2xl pl-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Chip tone={getCategoryTone(item.category || 'Technology')}>
                      {item.category || 'Technology'}
                    </Chip>
                    {getStatusChip(item.status)}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold font-montserrat tracking-tight" style={{ color: 'var(--foreground)' }}>
                    {item.courseTitle || `Course ID: #${item.courseId}`}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-orange-500" />
                      Trainer: <strong style={{ color: 'var(--foreground)' }}>{item.trainer || 'Instructor'}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-orange-500" />
                      Duration: <strong style={{ color: 'var(--foreground)' }}>{item.duration || 'Self-paced'}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-orange-500" />
                      Enrolled on:{' '}
                      <strong style={{ color: 'var(--foreground)' }}>
                        {item.enrollmentDate ? new Date(item.enrollmentDate).toLocaleDateString() : 'Recent'}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 w-full md:w-auto justify-end pt-3 md:pt-0 border-t md:border-t-0 border-border/60 pl-2 md:pl-0">
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/courses" className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      View Course
                    </Link>
                  </Button>
                  {!isCancelled && (
                    <button
                      onClick={() => handleCancelEnrollment(item.id, item.courseTitle)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-all cursor-pointer"
                      title="Unenroll from this course"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Unenroll
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyEnrollmentsPage;
