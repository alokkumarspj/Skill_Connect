import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Button } from '@/components/ui/button';
import { Logo, SkillConnectWordmark } from '@/components/logo';
import { Mail, Lock, User, ShieldCheck, GraduationCap, Eye, EyeOff, Loader2 } from 'lucide-react';

/**
 * Registration View
 * 
 * Clean onboarding with adaptive transparent branding and role selection.
 * 
 */
const RegisterPage = () => {
  const { register, loading } = useAuth();
  const { notifySuccess, notifyError } = useNotification();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('ROLE_STUDENT');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!email.trim() || !email.includes('@')) errs.email = 'Valid email is required';
    if (!password || password.length < 6) errs.password = 'Password must be at least 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await register(name, email, password, role);
    if (result.success) {
      notifySuccess(`Account created! Welcome, ${result.user.name}.`);
      navigate(result.user.role === 'ROLE_ADMIN' ? '/admin' : '/courses');
    } else {
      notifyError(result.message);
    }
  };

  return (
    <div className="py-12 flex items-center justify-center px-4">
      <div className="card-chai rounded-3xl max-w-md w-full p-8 transition-colors">
        
        {/* Header */}
        <div className="text-center mb-8">
          <Logo wordmark={false} size={48} className="mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-foreground font-montserrat tracking-tight">
            Create an Account
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Join <SkillConnectWordmark className="text-sm" /> to explore curriculums and enroll in programs.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-foreground uppercase mb-1.5 tracking-wider">
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alok Kumar"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition ${
                  errors.name ? 'border-destructive bg-destructive/10' : 'border-input'
                }`}
              />
            </div>
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-foreground uppercase mb-1.5 tracking-wider">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition ${
                  errors.email ? 'border-destructive bg-destructive/10' : 'border-input'
                }`}
              />
            </div>
            {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-foreground uppercase mb-1.5 tracking-wider">
              Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition ${
                  errors.password ? 'border-destructive bg-destructive/10' : 'border-input'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-foreground transition cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-destructive mt-1">{errors.password}</p>}
          </div>

          {/* Role Choice */}
          <div>
            <label className="block text-xs font-bold text-foreground uppercase mb-1.5 tracking-wider">
              Account Role
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setRole('ROLE_STUDENT')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  role === 'ROLE_STUDENT' ? 'shadow-sm' : 'hover:opacity-90'
                }`}
                style={{
                  backgroundColor: role === 'ROLE_STUDENT' ? 'var(--btn-solid-bg)' : 'var(--card)',
                  borderColor: role === 'ROLE_STUDENT' ? 'var(--btn-solid-bg)' : 'var(--border)',
                  color: role === 'ROLE_STUDENT' ? 'var(--btn-solid-fg)' : 'var(--muted-foreground)',
                }}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('ROLE_ADMIN')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  role === 'ROLE_ADMIN' ? 'shadow-sm' : 'hover:opacity-90'
                }`}
                style={{
                  backgroundColor: role === 'ROLE_ADMIN' ? 'var(--btn-solid-bg)' : 'var(--card)',
                  borderColor: role === 'ROLE_ADMIN' ? 'var(--btn-solid-bg)' : 'var(--border)',
                  color: role === 'ROLE_ADMIN' ? 'var(--btn-solid-fg)' : 'var(--muted-foreground)',
                }}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <Button
              type="submit"
              disabled={loading}
              variant="solid"
              size="lg"
              className="w-full flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Registering...</span>
                </>
              ) : (
                <span>Register Account</span>
              )}
            </Button>
          </div>
        </form>

        {/* Footer Link */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand hover:underline">
            Sign In here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
