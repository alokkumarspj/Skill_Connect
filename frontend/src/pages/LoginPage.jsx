import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Card, CardBody, CardTitle, CardText } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Logo, SkillConnectWordmark } from '@/components/logo';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

/**
 * User & Administrator Login View
 * 
 * Features transparent adaptive logo, demo evaluator buttons,
 * and high-contrast accessible inputs with seamless theme integration.
 * 
 */
const LoginPage = () => {
  const { login, loading } = useAuth();
  const { notifySuccess, notifyError } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = 'Email address is required';
    if (!password) errs.password = 'Password is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await login(email, password);
    if (result.success) {
      notifySuccess(`Welcome back, ${result.user.name}!`);
      const destination = location.state?.from?.pathname || (result.user.role === 'ROLE_ADMIN' ? '/admin' : '/courses');
      navigate(destination, { replace: true });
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
          <h2 className="text-2xl font-bold text-foreground font-montserrat tracking-tight flex items-baseline justify-center gap-1.5">
            <span>Sign In to</span>
            <SkillConnectWordmark className="text-2xl" />
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Access your course catalog, enrollments, or administrator panel.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
                placeholder="••••••••••••"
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
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </Button>
          </div>
        </form>

        {/* Footer Link */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-brand hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
