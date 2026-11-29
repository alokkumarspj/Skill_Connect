import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { RotatingWord } from '@/components/rotating-word';
import { FancyArrow } from '@/components/fancy-arrow';
import { AnimatedBadge } from '@/components/animated-badge';
import { Button } from '@/components/ui/button';
import { LiveDot } from '@/components/ui/live-dot';
import { CourseCard } from '@/components/course-card';
import { StatStrip } from '@/components/stat-strip';
import { Carousel } from '@/components/carousel';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { courseApi } from '@/api/courseApi';
import {
  ArrowRight,
  Flame,
  HelpCircle
} from 'lucide-react';

/**
 * SkillConnect Landing Page — Modern, User-Friendly Engineering Learning Platform
 * 
 * Sections:
 * 1. Hero with animated badge, rotating headline, hand-drawn fancy arrow, and CTAs
 * 2. High-impact Platform Impact Stats Strip
 * 3. Featured Tracks Carousel with smooth autoplay & arrow controls
 * 4. Curated Cohort Courses (with backend dynamic fetch)
 * 5. Why Choose SkillConnect (Learner-First Value Proposition Bento)
 * 6. Frequently Asked Questions (Accordion)
 * 7. System Architecture & Capstone Specs (Collapsible Evaluator View)
 * 8. High-Impact Enrollment CTA
 * 
 */
const HomePage = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    courseApi.getAllCourses()
      .then((data) => {
        if (data && data.length > 0) {
          setCourses(data.slice(0, 3));
        }
      })
      .catch(() => {
        setCourses([
          {
            id: 1,
            title: 'Full Stack Microservices with Spring Boot',
            category: 'Web Development',
            trainer: 'Rajesh Kulkarni',
            duration: '8 Weeks',
            fee: 4999,
            description: 'Master decoupled microservices architecture with Spring Cloud, OpenFeign, and resilience.'
          },
          {
            id: 2,
            title: 'Modern React 18 & Vite Frontend Masterclass',
            category: 'Frontend Development',
            trainer: 'Sneha Patel',
            duration: '6 Weeks',
            fee: 3999,
            description: 'Craft high-conversion web interfaces with Tailwind CSS, accessible primitives, and dark mode.'
          },
          {
            id: 3,
            title: 'Cloud Native DevOps & Docker Orchestration',
            category: 'Cloud Computing',
            trainer: 'Vikram Sengupta',
            duration: '10 Weeks',
            fee: 5999,
            description: 'Containerize multi-service applications with Docker Compose and production CI/CD workflows.'
          }
        ]);
      });
  }, []);

  // Platform impact statistics
  const platformStats = [
    { value: '15,000+', label: 'Active Learners' },
    { value: '12+', label: 'Curated Cohorts' },
    { value: '4.9 / 5', label: 'Average Rating' },
    { value: '100%', label: 'Hands-On Projects' },
  ];

  // Carousel Cohort highlights
  const carouselCohorts = [
    {
      title: 'DSA in Java',
      subtitle: 'Data structures & algorithms from zero to mastery',
      tag: 'Core CS',
      accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
      badge: 'Popular',
      slug: '/courses'
    },
    {
      title: 'Spring Boot 3',
      subtitle: 'Decoupled microservices, Eureka & resilience patterns',
      tag: 'Backend',
      accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      badge: 'Enterprise',
      slug: '/courses'
    },
    {
      title: 'Modern React 18',
      subtitle: 'Vite, hooks, custom state & production design systems',
      tag: 'Frontend',
      accent: 'from-blue-500/20 via-cyan-500/10 to-transparent',
      badge: 'Bestseller',
      slug: '/courses'
    },
    {
      title: 'DevOps & Docker',
      subtitle: 'Multi-container orchestration, CI/CD & cloud deploy',
      tag: 'Cloud & Infra',
      accent: 'from-purple-500/20 via-indigo-500/10 to-transparent',
      badge: 'Hands-on',
      slug: '/courses'
    },
    {
      title: 'FastAPI & GenAI',
      subtitle: 'Build production AI agents, vector search & APIs',
      tag: 'AI & Systems',
      accent: 'from-rose-500/20 via-pink-500/10 to-transparent',
      badge: 'Trending',
      slug: '/courses'
    }
  ];

  // Frequently Asked Questions
  const faqItems = [
    {
      id: 'faq-1',
      question: 'What makes SkillConnect different from other course platforms?',
      answer: 'SkillConnect focuses on authentic production engineering. Instead of isolated, toy code snippets, you develop decoupled microservices with Spring Boot 3, secure stateless JWT auth, and React 18 frontends configured with realistic business logic.'
    },
    {
      id: 'faq-2',
      question: 'Do I get lifetime access to all learning materials and updates?',
      answer: 'Yes! Once enrolled in a cohort or course, you receive lifetime access to all video walkthroughs, starter repositories, interactive quizzes, and future curriculum revisions.'
    },
    {
      id: 'faq-3',
      question: 'Are these courses suitable for both university students and working professionals?',
      answer: 'Absolutely. Every curriculum is organized sequentially: starting with core foundational principles, moving through hands-on intermediate labs, and culminating in full-scale enterprise capstones.'
    },
    {
      id: 'faq-4',
      question: 'How are assignments and capstone projects evaluated?',
      answer: 'Projects are evaluated through automated unit/integration test suites alongside rubric-based reviews checking architectural design, cleanliness, error handling, and performance.'
    },
    {
      id: 'faq-5',
      question: 'Where can I inspect the platform architecture and backend microservices?',
      answer: 'SkillConnect is open-architected! You can inspect our System Engineering & Microservices Architecture on the Features page or view the source repository for our Spring Cloud Feign clients, JWT guards, and Docker Compose configurations.'
    }
  ];

  return (
    <div className="space-y-24 py-10">
      
      {/* 1. Hero Section */}
      <section className="relative pt-6 pb-4 text-center max-w-4xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <AnimatedBadge>
            <LiveDot className="bg-emerald-500" />
            <span>Live Cohorts Open • Learn by Building</span>
          </AnimatedBadge>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground tracking-tight leading-[1.1] mb-6 font-sans"
        >
          Prepare for{' '}
          <span className="text-foreground">
            <RotatingWord words={['interviews', 'internships', 'production', 'contests']} />
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-base sm:text-xl max-w-2xl mx-auto mb-6 leading-relaxed"
        >
          Master distributed systems, Spring Boot microservices, and React with structured,{' '}
          <span className="highlight">hands-on engineering labs</span>.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-20 mb-16"
        >
          {/* Start Learning Button */}
          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="relative w-full sm:w-auto group"
          >
            {/* Hand-drawn Fancy Arrow anchored directly above Start Learning */}
            <div className="pointer-events-none select-none absolute -top-[70px] left-1/2 -translate-x-3/4 sm:left-2 sm:translate-x-0">
              <FancyArrow className="w-24 sm:w-28 text-orange-500 dark:text-orange-400 drop-shadow-sm" />
            </div>
            <Button 
              variant="solid" 
              size="lg" 
              iconRight={null}
              className="w-full sm:w-auto font-semibold px-6 shadow-sm hover:shadow-md transition-all duration-200" 
              asChild
            >
              <Link to="/courses" className="flex items-center justify-center gap-2">
                <span>Start learning</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>

          {/* See Architecture Button */}
          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="w-full sm:w-auto group"
          >
            <Button 
              variant="outline" 
              size="lg" 
              iconRight={null}
              className="w-full sm:w-auto font-semibold px-6 shadow-sm hover:shadow-md transition-all duration-200" 
              asChild
            >
              <Link to="/features#architecture" className="flex items-center justify-center gap-2">
                <span>See architecture</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Platform Impact Stats Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-10 border-t border-border/40 max-w-4xl mx-auto"
        >
          <StatStrip stats={platformStats} />
        </motion.div>
      </section>

      {/* 2. Trending Cohorts Carousel */}
      <section id="cohorts" className="max-w-6xl mx-auto px-4 scroll-mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-4 h-4 text-brand" />
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">Popular Cohorts</span>
          </div>
          <h2 className="text-2xl sm:text-[30px] font-semibold text-foreground font-montserrat">
            Featured Engineering Tracks
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Accelerate your career with <span className="highlight">deep-dive hands-on cohorts</span>.
          </p>
        </motion.div>

        <Carousel label="Featured Engineering Tracks" className="w-full">
          {carouselCohorts.map((cohort) => (
            <Link 
              key={cohort.title} 
              to={cohort.slug}
              className="w-[280px] sm:w-[320px] shrink-0 group block"
            >
              <div className="card-chai p-6 h-full flex flex-col justify-between transition-all duration-300 group-hover:scale-[1.02] group-hover:border-brand/40 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${cohort.accent} opacity-40 pointer-events-none`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-secondary text-foreground border border-border">
                      {cohort.tag}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-brand/10 text-brand border border-brand/20">
                      {cohort.badge}
                    </span>
                  </div>
                  <h3 className="font-montserrat font-bold text-xl text-foreground mb-2 group-hover:text-brand transition-colors">
                    {cohort.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {cohort.subtitle}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 border-t border-border/40 flex items-center justify-between text-xs font-medium text-foreground">
                  <span>Explore Syllabus</span>
                  <ArrowRight className="w-4 h-4 text-brand transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </Carousel>
      </section>

      {/* 3. Featured Curriculum Showcase (Interactive Cards) */}
      <section className="max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4"
        >
          <div>
            <h2 className="text-2xl sm:text-[30px] font-semibold text-foreground mb-2 font-montserrat">
              Curated Training Curriculums
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Level up with hands-on, <span className="highlight">production-grade curriculums</span>.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link to="/courses">
              View all tracks
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c, index) => {
            const fee = Number(c.fee) || 4999;
            const original = Math.round(fee * 3.5);
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="h-full"
              >
                <CourseCard
                  course={{
                    title: c.title,
                    href: `/courses`,
                    image: c.title.toLowerCase().includes('micro') ? '/brand/demo/devops.svg' : c.title.toLowerCase().includes('react') ? '/brand/demo/fastapi.svg' : '/brand/demo/dsa.svg',
                    description: c.description || 'Build production-grade systems and ship real-world microservice architectures.',
                    instructors: `Trainer: ${c.trainer}`,
                    badge: { label: c.category === 'Web Development' ? 'Bestseller' : c.category, variant: 'new' },
                    rating: 4.8,
                    chips: [c.duration || '8 Weeks', 'English'],
                    price: `₹${fee.toLocaleString('en-IN')}`,
                    originalPrice: `₹${original.toLocaleString('en-IN')}`,
                    action: 'View details'
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </section>



      {/* 5. Frequently Asked Questions (Accordion) */}
      <section className="max-w-4xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-semibold mb-3 border border-border">
            <HelpCircle className="w-3.5 h-3.5 text-brand" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-[30px] font-semibold text-foreground mb-3 font-montserrat">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Clear answers about cohorts, hands-on projects, <span className="highlight">and learning support</span>.
          </p>
        </motion.div>

        <Accordion type="single" collapsible defaultValue="faq-1" className="w-full">
          {faqItems.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-base sm:text-lg font-semibold">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base leading-relaxed font-normal">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* High-Impact Animated CTA Banner */}
      <section className="max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          whileHover={{ scale: 1.005, transition: { duration: 0.2 } }}
          className="card-chai p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-7 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-montserrat tracking-tight">
                Ready to Upgrade Your Engineering Journey?
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Join SkillConnect today to explore hands-on curriculums, experience production microservice architectures, and build real-world software.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Button variant="solid" size="lg" asChild>
                  <Link to="/register" className="font-semibold">
                    Create an account
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/courses" className="font-semibold">
                    Browse all courses
                  </Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <img
                src="/illustrations/Webinar-bro.svg"
                alt="Live engineering webinar illustration"
                className="w-full max-w-xs sm:max-w-sm select-none"
              />
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default HomePage;
