import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import {
  Terminal,
  Users,
  Award,
  Zap,
  Code2,
  Layers,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Server,
  Database,
  Lock,
  Globe,
  Cpu,
  ChevronDown,
} from 'lucide-react';

/**
 * Features Page — Showcases the SkillConnect Platform's Key Capabilities
 *
 * Moved from the HomePage "Engineered for Practical Mastery" section
 * and expanded with more platform features.
 *
 */
const FeaturesPage = () => {
  const [showArchitecture, setShowArchitecture] = useState(false);

  const learnerPillars = [
    {
      icon: Terminal,
      title: 'Production-Grade Projects',
      desc: 'Build real-world microservices with Spring Boot 3, Docker Compose, and production CI/CD pipelines — not toy demos.',
      tag: 'Hands-On',
      tone: 'amber',
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
    },
    {
      icon: Users,
      title: 'Cohort-Based Learning',
      desc: 'Join structured cohorts with peer collaboration, live Q&A sessions, and guided code reviews from industry mentors.',
      tag: 'Community',
      tone: 'blue',
      iconBg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25',
    },
    {
      icon: Award,
      title: 'Industry-Recognized Curriculum',
      desc: 'Curriculum designed by engineers from top-tier product companies, covering patterns used at scale in production.',
      tag: 'Quality',
      tone: 'success',
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    },
    {
      icon: Zap,
      title: 'Progressive Difficulty',
      desc: 'Start from fundamentals and progressively advance to enterprise patterns — each module builds on the last.',
      tag: 'Structured',
      tone: 'special',
      iconBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/25',
    },
  ];

  const platformFeatures = [
    {
      icon: Code2,
      title: 'Full-Stack Coverage',
      desc: 'From Spring Boot 3 backend microservices to React 18 frontends with Vite, Tailwind CSS, and modern design systems.',
      highlight: true,
    },
    {
      icon: Layers,
      title: 'Microservice Architecture',
      desc: 'Decoupled services on isolated ports with OpenFeign declarative clients, Eureka discovery, and circuit-breaker resilience.',
      highlight: false,
    },
    {
      icon: ShieldCheck,
      title: 'Stateless JWT Security',
      desc: 'SHA-256 HMAC signed bearer tokens, BCrypt password hashing, and role-based access control (ADMIN / STUDENT).',
      highlight: false,
    },
    {
      icon: Database,
      title: 'Flexible Persistence',
      desc: 'Hibernate / JPA abstraction supporting MySQL, PostgreSQL, or zero-config in-memory H2 with seed scripts.',
      highlight: false,
    },
    {
      icon: Globe,
      title: 'Enterprise Design System',
      desc: 'High-contrast accessible typography, responsive cards, seamless theme switching, and motion animations.',
      highlight: true,
    },
    {
      icon: Server,
      title: 'Docker Compose Ready',
      desc: 'Multi-container orchestration with docker-compose.yml for development, staging, and production environments.',
      highlight: false,
    },
  ];

  const learningPath = [
    { step: '01', title: 'Foundation', desc: 'Core Java, Spring fundamentals, HTML/CSS/JS basics' },
    { step: '02', title: 'Backend Development', desc: 'Spring Boot 3, REST APIs, JPA, security filters' },
    { step: '03', title: 'Frontend Mastery', desc: 'React 18, Vite, Tailwind CSS, component design' },
    { step: '04', title: 'Integration & Deploy', desc: 'Microservices, Docker, CI/CD, production patterns' },
  ];

  return (
    <div className="space-y-24 py-10">
      {/* Hero */}
      <section className="relative pt-6 pb-4 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex justify-center lg:justify-start"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs font-semibold border border-border" style={{ color: 'var(--foreground)' }}>
                <Layers className="w-3.5 h-3.5 text-brand" />
                <span>Platform Features</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6 font-montserrat"
              style={{ color: 'var(--foreground)' }}
            >
              Engineered for{' '}
              <span className="highlight">Practical Mastery</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              style={{ color: 'var(--muted-foreground)' }}
            >
              Everything you need to transform from learning syntax to shipping production code — structured, hands-on, and industry-aligned.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <img
              src="/illustrations/Learning-bro.svg"
              alt="Practical engineering learning illustration"
              className="w-full max-w-sm sm:max-w-md drop-shadow-sm select-none"
            />
          </motion.div>
        </div>
      </section>

      {/* Learner-First Value Proposition */}
      <section className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs font-semibold mb-3 border border-border" style={{ color: 'var(--foreground)' }}>
            <Award className="w-3.5 h-3.5 text-brand" />
            <span>The SkillConnect Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-[30px] font-semibold mb-3 font-montserrat" style={{ color: 'var(--foreground)' }}>
            Why Learners Choose Us
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: 'var(--muted-foreground)' }}>
            Four pillars that make SkillConnect the best path from <span className="highlight">student to engineer</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learnerPillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative card-chai overflow-hidden p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-shadow duration-300"
              >
                {/* Minimal top highlight bar on hover */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border shadow-xs transition-transform duration-200 group-hover:scale-110 ${pillar.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] opacity-40" style={{ color: 'var(--foreground)' }}>
                        0{i + 1}
                      </span>
                      <Chip tone={pillar.tone}>{pillar.tag}</Chip>
                    </div>
                  </div>
                  <h3 className="font-montserrat font-bold text-xl mb-2 tracking-tight group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors" style={{ color: 'var(--foreground)' }}>
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Platform Technical Features */}
      <section className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs font-semibold mb-3 border border-border" style={{ color: 'var(--foreground)' }}>
            <Cpu className="w-3.5 h-3.5 text-brand" />
            <span>System Engineering Specs</span>
          </div>
          <h2 className="text-2xl sm:text-[30px] font-semibold mb-3 font-montserrat" style={{ color: 'var(--foreground)' }}>
            Enterprise Architecture Highlights
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: 'var(--muted-foreground)' }}>
            Architected from the ground up following <span className="highlight">modern cloud microservice patterns</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platformFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`card-chai p-6 ${feature.highlight ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-brand border border-border shadow-sm mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-montserrat font-bold text-lg mb-2" style={{ color: 'var(--foreground)' }}>
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Learning Path */}
      <section className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-[30px] font-semibold mb-3 font-montserrat" style={{ color: 'var(--foreground)' }}>
            Your Learning Path
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: 'var(--muted-foreground)' }}>
            A structured journey from <span className="highlight">fundamentals to full-stack mastery</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {learningPath.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-chai p-6 flex gap-4 items-start"
            >
              <span className="text-3xl font-bold font-montserrat text-brand/30 select-none">{item.step}</span>
              <div>
                <h3 className="font-montserrat font-bold text-lg mb-1" style={{ color: 'var(--foreground)' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Evaluator Architecture Drawer (Moved from HomePage) */}
      <section id="architecture" className="max-w-6xl mx-auto px-4 scroll-mt-20">
        <div className="card-chai p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/40">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary text-foreground text-xs font-semibold mb-2 border border-border">
                <Cpu className="w-3.5 h-3.5 text-brand" />
                <span>Wipro Capstone Spec</span>
              </div>
              <h3 className="font-montserrat font-bold text-xl text-foreground">
                System Engineering &amp; Microservices Architecture
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                For project evaluators: inspect the underlying Spring Boot 3 microservices and security topology.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowArchitecture(!showArchitecture)}
              iconRight={<ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showArchitecture ? 'rotate-180' : ''}`} />}
            >
              {showArchitecture ? 'Hide architecture specs' : 'View architecture specs'}
            </Button>
          </div>

          <AnimatePresence>
            {showArchitecture && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden pt-6 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Service 1: Auth Service */}
                  <div className="p-5 rounded-2xl bg-secondary/50 border border-border/60">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono uppercase font-bold text-brand px-2 py-0.5 rounded bg-brand/10 border border-brand/20">
                        Port 8081
                      </span>
                      <Lock className="w-4 h-4 text-brand" />
                    </div>
                    <h4 className="font-montserrat font-bold text-base text-foreground mb-1">
                      auth-service
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      Stateless JWT bearer token generation, BCrypt password hashing, and role-based authorization (ADMIN / STUDENT).
                    </p>
                    <div className="text-[11px] text-muted-foreground space-y-1">
                      <div>• Spring Security 6 filter chain</div>
                      <div>• SHA-256 HMAC signed tokens</div>
                    </div>
                  </div>

                  {/* Service 2: Course Service */}
                  <div className="p-5 rounded-2xl bg-secondary/50 border border-border/60">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono uppercase font-bold text-emerald-500 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                        Port 8082
                      </span>
                      <Server className="w-4 h-4 text-emerald-500" />
                    </div>
                    <h4 className="font-montserrat font-bold text-base text-foreground mb-1">
                      course-service
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      Course catalog domain, curriculum CRUD endpoints, trainer assignments, and fee schedule persistence.
                    </p>
                    <div className="text-[11px] text-muted-foreground space-y-1">
                      <div>• Spring Data JPA &amp; Hibernate</div>
                      <div>• H2 / MySQL / PostgreSQL support</div>
                    </div>
                  </div>

                  {/* Service 3: Enrollment Service */}
                  <div className="p-5 rounded-2xl bg-secondary/50 border border-border/60">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono uppercase font-bold text-brand px-2 py-0.5 rounded bg-brand/10 border border-brand/20">
                        Port 8083
                      </span>
                      <Database className="w-4 h-4 text-brand" />
                    </div>
                    <h4 className="font-montserrat font-bold text-base text-foreground mb-1">
                      enrollment-service
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      Student enrollment management, subscription status tracking, and OpenFeign inter-service course lookups.
                    </p>
                    <div className="text-[11px] text-muted-foreground space-y-1">
                      <div>• OpenFeign declarative REST client</div>
                      <div>• Idempotent subscription lifecycle</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-secondary/30 border border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Microservices communicate over isolated REST boundaries with zero shared session state.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-brand">Docker Compose Ready</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-chai p-8 sm:p-14 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-montserrat tracking-tight" style={{ color: 'var(--foreground)' }}>
            Ready to Start Building?
          </h2>
          <p className="text-sm sm:text-base mb-8 leading-relaxed max-w-lg mx-auto" style={{ color: 'var(--muted-foreground)' }}>
            Explore our courses and start your journey to becoming a production-ready engineer.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="solid" size="lg" asChild>
              <Link to="/courses" className="font-semibold">
                Browse Courses
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/register" className="font-semibold">
                Create Account
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default FeaturesPage;
