import React from 'react';
import { Card, CardBody, CardFooter, CardMedia, CardText, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { Star, Pencil } from 'lucide-react';

/**
 * Course Card Component
 * 
 * Features:
 * - Hexagon glow warm media thumbnail with tech title and subtitle
 * - "Bestseller" badge on top-left
 * - "4.7 ★" rating on top-right
 * - Clean Montserrat card title and 2-line summary
 * - Chips for duration and language
 * - Current price in INR with strikethrough original price
 * - "View details" button and instant "Enroll" action
 * 
 */
const CourseCard = ({ course, isEnrolled, isAdmin, onEnroll, onEdit, onViewDetails }) => {
  // Generate original price (simulated 75% catalog discount)
  const feeNum = Number(course.fee) || 499;
  const originalPrice = Math.round(feeNum * 3.5);

  return (
    <Card className="h-full flex flex-col justify-between">
      {/* Aspect-video media banner with dark warm hexagon glow */}
      <CardMedia className="relative flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#2a1708] via-[#1a0f05] to-[#120a04] border-b border-white/5 select-none text-center">
        {/* Top Badges */}
        <Badge variant="new" className="absolute top-2.5 left-2.5 bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-[10px] px-2 py-0.5 font-semibold">
          {course.category === 'Web Development' ? 'Bestseller' : course.category}
        </Badge>
        
        <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md text-[11px] font-bold text-white border border-white/10">
          <span>4.8</span>
          <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline" />
        </div>

        {/* Center Thumbnail Typography */}
        <div className="my-auto py-2">
          <h2 className="font-montserrat text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none mb-1">
            {course.title.split(' ')[0]} {course.title.split(' ')[1] || ''}
          </h2>
          <p className="text-xs text-orange-200/80 font-medium">
            with {course.trainer}
          </p>
        </div>
      </CardMedia>

      {/* Card Content */}
      <CardBody className="p-4 pt-3 flex-1 flex flex-col justify-between">
        <div>
          <CardTitle 
            className="cursor-pointer hover:text-orange-500 transition-colors text-base font-bold mb-1.5 line-clamp-1"
            style={{ color: 'var(--foreground)' }}
            onClick={() => onViewDetails(course)}
          >
            {course.title}
          </CardTitle>

          <CardText
            className="text-xs line-clamp-2 leading-relaxed mb-3 opacity-80"
            style={{ color: 'var(--foreground)' }}
          >
            {course.description || 'Build production-grade backends and ship real-world features with modern enterprise stacks.'}
          </CardText>

          {/* Colored Meta Pills */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            <Chip tone="amber">
              {course.duration}
            </Chip>
            <Chip tone="blue">
              English
            </Chip>
          </div>
        </div>

        {/* Card Footer: Price & Action buttons */}
        <CardFooter className="pt-3 border-t border-border/40 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-montserrat text-lg font-bold" style={{ color: 'var(--foreground)' }}>
              ₹{feeNum.toLocaleString('en-IN')}
            </span>
            <span className="font-montserrat text-xs text-rose-500/80 line-through">
              ₹{originalPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(course)}
              className="text-xs px-3 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              Details
            </Button>
            
            {isAdmin ? (
              <Button
                variant="solid"
                size="sm"
                iconRight={null}
                onClick={() => onEdit && onEdit(course)}
                className="text-xs px-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:!bg-orange-500 hover:!text-white active:scale-95"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </Button>
            ) : isEnrolled ? (
              <Button
                variant="muted"
                size="sm"
                disabled
                className="text-xs px-3 cursor-default"
              >
                Enrolled
              </Button>
            ) : (
              <Button
                variant="solid"
                size="sm"
                iconRight={null}
                onClick={() => onEnroll(course)}
                className="text-xs px-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:!bg-orange-500 hover:!text-white active:scale-95"
              >
                Enroll
              </Button>
            )}
          </div>
        </CardFooter>
      </CardBody>
    </Card>
  );
};

export default CourseCard;
