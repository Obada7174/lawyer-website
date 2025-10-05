'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export default function Card({ children, className = '', hover = true, gradient = false }: CardProps) {
  const baseStyles = `
    bg-[var(--card-bg)]
    border border-[var(--border)]
    rounded-2xl
    p-6
    transition-all duration-300
    ${gradient ? 'bg-gradient-to-br from-[var(--card-bg)] to-[var(--border)]/30' : ''}
  `;

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className={`${baseStyles} shadow-md hover:shadow-xl ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return <div className={`${baseStyles} shadow-md ${className}`}>{children}</div>;
}
