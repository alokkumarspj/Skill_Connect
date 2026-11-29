import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Server,
  Database,
  Globe,
  ArrowRight,
  Layers,
  Users,
  ExternalLink,
} from 'lucide-react';

/**
 * Developers Page — Team & Technology Showcase
 *
 * Highlights the development team, tech stack, and open-source
 * contributions behind the SkillConnect platform.
 *
 */
const DevelopersPage = () => {
  const team = [
    {
      name: 'Alok Kumar',
      role: 'Full-Stack Engineer & Project Lead',
      badge: 'Lead Architect',
      bio: 'Architected the SkillConnect platform — from Spring Boot 3 microservices with JWT security to the React 18 design system with responsive theming.',
      image: '/illustrations/developer-avatar.png',
      skills: [
        { label: 'Spring Boot 3', tone: 'success' },
        { label: 'React 18', tone: 'blue' },
        { label: 'Microservices', tone: 'amber' },
        { label: 'JWT Security', tone: 'special' },
      ],
      links: {
        github: 'https://github.com/alokkumarspj',
        linkedin: 'https://www.linkedin.com/in/alok-kumar-04ba70317?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        email: 'mailto:alokkumargohi@gmail.com',
      },
    },
    {
      name: 'Mayank Vats',
      role: 'Frontend & UI/UX Engineer',
      badge: 'Core Contributor',
      bio: 'Built responsive React 18 interfaces, Tailwind CSS component systems, course discovery flows, and interactive student dashboards.',
      image: '/illustrations/krishna-avatar.jpg',
      skills: [
        { label: 'React 18', tone: 'blue' },
        { label: 'Tailwind CSS', tone: 'success' },
        { label: 'UI/UX Design', tone: 'special' },
        { label: 'Axios & Routing', tone: 'amber' },
      ],
      links: {
        github: 'https://github.com/Deo-Mohan/Wipro-Project-',
        linkedin: 'https://linkedin.com',
        email: 'mailto:mayank@skillconnect.dev',
      },
    },
    {
      name: 'Abhinav Prabhakar',
      role: 'Backend Microservices Engineer',
      badge: 'Core Contributor',
      bio: 'Engineered the course catalog and enrollment microservices with Spring Data JPA, OpenFeign inter-service communication, and REST validation.',
      image: '/illustrations/developer-avatar.png',
      skills: [
        { label: 'Java & Spring', tone: 'success' },
        { label: 'OpenFeign', tone: 'amber' },
        { label: 'REST APIs', tone: 'blue' },
        { label: 'MySQL / JPA', tone: 'special' },
      ],
      links: {
        github: 'https://github.com/Deo-Mohan/Wipro-Project-',
        linkedin: 'https://linkedin.com',
        email: 'mailto:abhinav@skillconnect.dev',
      },
    },
    {
      name: 'Ashmit Sinha',
      role: 'Security, Database & QA Engineer',
      badge: 'Core Contributor',
      bio: 'Implemented stateless JWT security pipelines, database schemas and seed datasets, Docker orchestration, and automated JUnit/Postman test suites.',
      image: '/illustrations/krishna-avatar.jpg',
      skills: [
        { label: 'Spring Security', tone: 'special' },
        { label: 'MySQL / H2', tone: 'success' },
        { label: 'Docker Compose', tone: 'blue' },
        { label: 'JUnit & QA', tone: 'amber' },
      ],
      links: {
        github: 'https://github.com/Deo-Mohan/Wipro-Project-',
        linkedin: 'https://linkedin.com',
        email: 'mailto:ashmit@skillconnect.dev',
      },
    },
  ];

  const techStack = [
    {
      category: 'Backend',
      icon: Server,
      items: [
        'Spring Boot 3.4',
        'Spring Security 6',
        'Spring Data JPA / Hibernate',
        'OpenFeign REST Clients',
        'BCrypt + JWT (SHA-256 HMAC)',
      ],
    },
    {
      category: 'Frontend',
      icon: Globe,
      items: [
        'React 18 + Vite 6',
        'Tailwind CSS 3',
        'Radix UI Primitives',
        'Framer Motion',
        'React Router v6',
      ],
    },
    {
      category: 'Database',
      icon: Database,
      items: [
        'H2 (Dev)',
        'MySQL (Production)',
        'PostgreSQL (Production)',
        'Hibernate DDL Auto',
        'Seed Script Bootstrap',
      ],
    },
    {
      category: 'DevOps & Tooling',
      icon: Code2,
      items: [
        'Docker Compose',
        'Multi-service orchestration',
        'ESLint + Prettier',
        'Vite HMR',
        'Git branching strategy',
      ],
    },
  ];

  const repoStats = [
    { label: 'Microservices', value: '3' },
    { label: 'API Endpoints', value: '25+' },
    { label: 'React Components', value: '40+' },
    { label: 'Lines of Code', value: '15K+' },
  ];

  return (
    <div className="space-y-24 py-10">
      {/* Hero */}
      <section className="relative pt-6 pb-4 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs font-semibold border border-border" style={{ color: 'var(--foreground)' }}>
            <Users className="w-3.5 h-3.5 text-brand" />
            <span>Meet the Team</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6 font-montserrat"
          style={{ color: 'var(--foreground)' }}
        >
          Built by <span className="highlight">Engineers</span>,{' '}
          for Engineers
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          style={{ color: 'var(--muted-foreground)' }}
        >
          The people and technologies powering the SkillConnect learning platform.
        </motion.p>

        {/* Repo Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
        >
          {repoStats.map((stat) => (
            <div key={stat.label} className="card-chai p-4 text-center">
              <div className="text-2xl font-bold font-montserrat text-brand">{stat.value}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Team Members */}
      <section className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-[30px] font-semibold mb-3 font-montserrat" style={{ color: 'var(--foreground)' }}>
            Development Team
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: 'var(--muted-foreground)' }}>
            The engineers behind <span className="highlight">SkillConnect's architecture</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative card-chai overflow-hidden p-7 sm:p-8 shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              {/* Top warm gradient accent bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600" />
              {/* Subtle corner ambient glow on hover */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-orange-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex flex-col sm:flex-row items-start gap-5 sm:gap-6">
                {/* Developer Avatar */}
                <div className="relative shrink-0">
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-orange-500/40 shadow-md shadow-orange-500/15 transition-transform duration-300 group-hover:scale-105 bg-secondary"
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="font-montserrat font-bold text-xl sm:text-2xl tracking-tight" style={{ color: 'var(--foreground)' }}>
                      {member.name}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                      {member.badge}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 mb-3">
                    {member.role}
                  </p>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>
                    {member.bio}
                  </p>

                  {/* Skill Pills */}
                  {member.skills && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {member.skills.map((skill) => (
                        <Chip key={skill.label} tone={skill.tone}>
                          {skill.label}
                        </Chip>
                      ))}
                    </div>
                  )}

                  {/* Animated Social Buttons */}
                  <div className="flex items-center gap-2.5 pt-3 border-t border-border/50">
                    {member.links.github && (
                      <motion.a
                        whileHover={{ y: -2, scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        href={member.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary border border-border text-xs font-semibold hover:border-orange-500/50 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                        style={{ color: 'var(--foreground)' }}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </motion.a>
                    )}
                    {member.links.linkedin && (
                      <motion.a
                        whileHover={{ y: -2, scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        href={member.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary border border-border text-xs font-semibold hover:border-orange-500/50 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                        style={{ color: 'var(--foreground)' }}
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        <span>LinkedIn</span>
                      </motion.a>
                    )}
                    {member.links.email && (
                      <motion.a
                        whileHover={{ y: -2, scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        href={member.links.email}
                        aria-label="Email"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary border border-border text-xs font-semibold hover:border-orange-500/50 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                        style={{ color: 'var(--foreground)' }}
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Email</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-xs font-semibold mb-3 border border-border" style={{ color: 'var(--foreground)' }}>
            <Layers className="w-3.5 h-3.5 text-brand" />
            <span>Technology Stack</span>
          </div>
          <h2 className="text-2xl sm:text-[30px] font-semibold mb-3 font-montserrat" style={{ color: 'var(--foreground)' }}>
            Powered by Modern Engineering
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: 'var(--muted-foreground)' }}>
            The tools and frameworks behind <span className="highlight">production-grade learning</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techStack.map((stack, i) => {
            const Icon = stack.icon;
            return (
              <motion.div
                key={stack.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="card-chai p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-brand border border-border shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-montserrat font-bold text-lg" style={{ color: 'var(--foreground)' }}>
                    {stack.category}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {stack.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm" style={{ color: 'var(--muted-foreground)' }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-brand/50 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Open Source CTA */}
      <section className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-chai p-8 sm:p-14 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-montserrat tracking-tight" style={{ color: 'var(--foreground)' }}>
            Explore the Source Code
          </h2>
          <p className="text-sm sm:text-base mb-8 leading-relaxed max-w-lg mx-auto" style={{ color: 'var(--muted-foreground)' }}>
            SkillConnect is open-architected. Inspect the microservices, security topology, and design system on GitHub.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="solid" size="lg" iconRight={<ExternalLink className="w-4 h-4" />} asChild>
              <a href="https://github.com/Deo-Mohan/Wipro-Project-" target="_blank" rel="noopener noreferrer" className="font-semibold">
                View on GitHub
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/courses" className="font-semibold">
                Explore Courses
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default DevelopersPage;
