import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { Logo, SkillConnectWordmark } from '@/components/logo';
import { 
  GraduationCap, 
  BookOpen, 
  BookmarkCheck, 
  ShieldCheck, 
  LogIn, 
  LogOut, 
  User as UserIcon,
  Menu,
  X,
  Layers,
  Users
} from 'lucide-react';

/**
 * Top Navigation Header
 * 
 * Clean minimal navigation with dynamic links based on user roles (Student vs Admin).
 * Uses transparent SkillConnect vector logo adaptive across themes.
 * 
 */
const Navbar = () => {
  const { user, logout, isAdmin, isStudent } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (active, isBrand = false) =>
    `group relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
      isBrand ? 'text-brand' : 'hover:text-orange-600 dark:hover:text-orange-400'
    } after:content-[''] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[2px] after:rounded-full after:bg-orange-500 after:origin-center after:transition-transform after:duration-200 ${
      active
        ? 'text-orange-600 dark:text-orange-400 after:scale-x-100'
        : `${isBrand ? '' : 'text-muted-foreground'} after:scale-x-0 hover:after:scale-x-100`
    }`;

  return (
    <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Platform Name - Transparent Adaptive Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <Logo size={38} wordmark={false} />
            <div className="flex flex-col items-start justify-center leading-none">
              <SkillConnectWordmark className="text-xl" />
              <span className="hidden sm:inline-block mt-0.5 text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border/80 leading-none">
                Learning Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {/* Admin Link: Course Management (First for Admins) */}
            {isAdmin && (
              <Link to="/admin" className={navLinkClass(isActive('/admin'), true)}>
                <ShieldCheck className="w-4 h-4 text-brand transition-transform duration-200 group-hover:scale-110" />
                Admin Console
              </Link>
            )}

            {!isAdmin && (
              <Link to="/courses" className={navLinkClass(isActive('/courses'))}>
                <BookOpen className="w-4 h-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-orange-500 dark:group-hover:text-orange-400" />
                Courses
              </Link>
            )}

            <Link to="/features" className={navLinkClass(isActive('/features'))}>
              <Layers className="w-4 h-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-orange-500 dark:group-hover:text-orange-400" />
              Features
            </Link>

            <Link to="/developers" className={navLinkClass(isActive('/developers'))}>
              <Users className="w-4 h-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-orange-500 dark:group-hover:text-orange-400" />
              Developers
            </Link>

            {/* Student Link: My Enrollments (Students only) */}
            {isStudent && (
              <Link to="/my-enrollments" className={navLinkClass(isActive('/my-enrollments'))}>
                <BookmarkCheck className="w-4 h-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-orange-500 dark:group-hover:text-orange-400" />
                My Enrollments
              </Link>
            )}
          </div>

          {/* Desktop Right Action Area: User Session or Login */}
          <div className="hidden md:flex items-center gap-3.5">
            <ThemeSwitcher />
            <span className="h-6 w-px bg-border/80" aria-hidden="true" />
            {user ? (
              <div className="flex items-center gap-3.5">
                <Link
                  to={isAdmin ? '/admin' : '/my-enrollments'}
                  className="group flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full bg-secondary/60 hover:bg-secondary transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center font-extrabold text-xs uppercase shadow-sm shadow-orange-500/20 transition-transform duration-200 group-hover:scale-105">
                    {user.name ? user.name.charAt(0) : 'U'}
                  </div>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-bold leading-none mb-1" style={{ color: 'var(--foreground)' }}>
                      {user.name}
                    </p>
                    <Chip
                      tone={isAdmin ? 'amber' : 'success'}
                      className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0 leading-4"
                    >
                      {isAdmin ? 'Admin' : 'Student'}
                    </Chip>
                  </div>
                </Link>

                <span className="h-6 w-px bg-border/80" aria-hidden="true" />

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  title="Sign out"
                  aria-label="Sign out"
                  className="font-semibold hover:!border-red-500/50 hover:!text-red-600 dark:hover:!text-red-400"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">Sign Out</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/login" className="flex items-center gap-1.5 font-semibold">
                    <LogIn className="w-3.5 h-3.5" />
                    Sign In
                  </Link>
                </Button>
                <Button variant="solid" size="sm" asChild>
                  <Link to="/register" className="font-semibold">
                    Register
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeSwitcher />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-foreground hover:bg-secondary cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 pt-3 pb-5 space-y-2">
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-brand hover:bg-secondary"
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Console
            </Link>
          )}
          {!isAdmin && (
            <Link
              to="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-foreground hover:bg-secondary"
            >
              <BookOpen className="w-4 h-4" />
              Courses
            </Link>
          )}
          <Link
            to="/features"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <Layers className="w-4 h-4" />
            Features
          </Link>
          <Link
            to="/developers"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-foreground hover:bg-secondary"
          >
            <Users className="w-4 h-4" />
            Developers
          </Link>
          {isStudent && (
            <Link
              to="/my-enrollments"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-foreground hover:bg-secondary"
            >
              <BookmarkCheck className="w-4 h-4" />
              My Enrollments
            </Link>
          )}
          {user ? (
            <div className="pt-3 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-foreground">{user.name}</p>
                  <p className="text-[10px] text-muted-foreground">{user.email}</p>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-destructive hover:bg-destructive/10"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-3 border-t border-border flex gap-2">
              <Button variant="outline" size="sm" className="w-full font-semibold" asChild>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  Sign In
                </Link>
              </Button>
              <Button variant="solid" size="sm" className="w-full font-semibold" asChild>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                  Register
                </Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
