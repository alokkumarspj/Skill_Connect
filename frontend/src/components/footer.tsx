import * as React from 'react'
import { cn } from '@/lib/utils'

export type FooterLink = { 
  label: string; 
  href: string; 
  external?: boolean; 
  icon?: React.ReactNode;
  iconHoverClass?: string;
}

export type FooterSection = { 
  title: string; 
  links: FooterLink[]; 
  wide?: boolean 
}

/**
 * SkillConnect Platform Footer — Clean, Arranged, and Aesthetic
 * 
 * Inspired by modern high-craft design systems:
 * - Minimal, spacious 2-column layout (Brand on left, 3 crisp link columns on right)
 * - Rounded card container with subtle hairline border and backdrop blur
 * - High-contrast readable typography in both dark and light modes
 * 
 */
export function Footer({
  logo,
  tagline = 'Home for Programmers',
  owner = 'SkillConnect. All rights reserved.',
  sections,
  className,
}: {
  logo: React.ReactNode
  tagline?: React.ReactNode
  owner?: string
  sections: FooterSection[]
  className?: string
}) {
  return (
    <footer className={cn('relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-10 pb-12 mt-auto font-montserrat', className)}>
      <div className="rounded-3xl border p-8 sm:p-12 shadow-sm transition-colors duration-200" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          
          {/* Left Column: Brand, Tagline & Copyright */}
          <div className="flex flex-col justify-between space-y-6 lg:max-w-sm">
            <div>
              <div className="mb-4 inline-flex items-center">{logo}</div>
              <p className="text-sm font-medium tracking-tight" style={{ color: 'var(--foreground)' }}>
                {tagline}
              </p>
            </div>
            
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              &copy; {new Date().getFullYear()} {owner}
            </p>
          </div>

          {/* Right Columns: Products, Resources, Social */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12 lg:gap-16">
            {sections.map((section) => (
              <div key={section.title} className="flex flex-col">
                <h3 className="mb-4 text-xs font-bold tracking-wider uppercase" style={{ color: 'var(--foreground)' }}>
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group inline-flex items-center gap-2 text-sm transition-all duration-200 hover:translate-x-1 hover:!text-[var(--foreground)]"
                        style={{ color: 'var(--muted-foreground)' }}
                      >
                        {link.icon ? (
                          <span
                            className={cn('shrink-0 transition-all duration-200 group-hover:scale-110', link.iconHoverClass)}
                            style={{ color: 'inherit' }}
                          >
                            {link.icon}
                          </span>
                        ) : null}
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </footer>
  )
}
